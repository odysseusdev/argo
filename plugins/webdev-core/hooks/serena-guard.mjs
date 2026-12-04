/**
 * argo serena guard.
 * session-start: in a repo with a serena project, tells Claude to load serena and read its instructions.
 * pre-tool-use: when Claude searches code with Grep, or grep/rg in Bash, points it at serena.
 * mode comes from ARGO_SERENA_MODE: "remind", "block-once" (default: deny the first code search per session, remind after), "block" (deny every one).
 * does nothing in repos without .serena/project.yml, and never touches searches over docs and prose.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** the event this run handles. */
const event = process.argv[2];

/** how hard the guard pushes. */
const mode = process.env.ARGO_SERENA_MODE ?? 'block-once';

/** file extensions that count as prose, not code. */
const proseExtensions = /\.(md|mdx|txt|json|ya?ml|csv|lock|log)\b/i;

/** folders that hold prose or generated output, not code to navigate. */
const proseFolders = /(^|[\s/'"=])(docs|openspec|\.serena|node_modules|dist|build|\.next|data)(\/|\s|$)/i;

/** shell commands that search code. starts a command only, so piped filters like `test | grep FAIL` don't count. */
const searchCommand = /(^|[;&(])\s*(grep|rg|ag|ack)\s/;

const serenaHowTo =
  'this repo has a serena project. for code navigation, use serena: if its tools are not loaded, load them with ToolSearch (query "+serena"), call initial_instructions once per session, then use find_symbol and find_referencing_symbols before editing or adding any function, component, hook or type, including files you already know. grep is fine for prose, copy, config and text mentions.';

/**
 * Reads all of stdin as a string.
 * @returns {Promise<string>} the raw hook input.
 */
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * Decides whether a tool call is a code search that serena should handle.
 * @param {string} toolName the tool being called.
 * @param {Record<string, unknown>} toolInput the tool's input.
 * @returns {boolean} true when it searches code.
 */
function isCodeSearch(toolName, toolInput) {
  if (toolName === 'Grep') {
    const target = [toolInput.path, toolInput.glob, toolInput.type]
      .filter((value) => typeof value === 'string' && value.length > 0)
      .join(' ');
    if (proseExtensions.test(target) || proseFolders.test(target)) return false;
    if (toolInput.type && !/^(ts|js|tsx|jsx|cs|csharp|typescript|javascript)$/i.test(String(toolInput.type))) return false;
    return true;
  }
  if (toolName === 'Bash') {
    const command = String(toolInput.command ?? '');
    if (!searchCommand.test(command)) return false;
    if (/\bgit\s+(log|grep|diff)/.test(command)) return false;
    if (proseExtensions.test(command) || proseFolders.test(command)) return false;
    return true;
  }
  return false;
}

/**
 * Records that this session has already been blocked once.
 * @param {string} sessionId the Claude Code session id.
 * @returns {boolean} true if this is the first block for the session.
 */
function markFirstBlock(sessionId) {
  const folder = join(tmpdir(), 'argo-serena-guard');
  const marker = join(folder, sessionId.replace(/[^\w-]/g, ''));
  if (existsSync(marker)) return false;
  mkdirSync(folder, { recursive: true });
  writeFileSync(marker, '');
  return true;
}

/**
 * Prints a hook response and exits.
 * @param {Record<string, unknown>} hookSpecificOutput the event-specific output.
 * @returns {void}
 */
function respond(hookSpecificOutput) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput }));
  process.exit(0);
}

const input = JSON.parse((await readStdin()) || '{}');
const projectDir = process.env.CLAUDE_PROJECT_DIR ?? input.cwd ?? process.cwd();
if (!existsSync(join(projectDir, '.serena', 'project.yml'))) process.exit(0);

if (event === 'session-start') {
  respond({ hookEventName: 'SessionStart', additionalContext: serenaHowTo });
}

if (event === 'pre-tool-use' && isCodeSearch(input.tool_name ?? '', input.tool_input ?? {})) {
  const shouldBlock = mode === 'block' || (mode === 'block-once' && markFirstBlock(String(input.session_id ?? 'unknown')));
  if (shouldBlock) {
    respond({
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: `use serena for this code search. ${serenaHowTo}`,
    });
  }
  respond({
    hookEventName: 'PreToolUse',
    additionalContext:
      'reminder: this looks like a code search. use serena find_symbol or find_referencing_symbols instead (load with ToolSearch "+serena"), unless you are searching text.',
  });
}

process.exit(0);
