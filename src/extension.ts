import * as vscode from "vscode";

let timeElapsed = 0;
let timeActive = 0;
let timeElapsedThisSession = 0;
let timeActiveThisSession = 0;
const ONE_MINUTE = 1000 * 60;

export function activate(context: vscode.ExtensionContext) {
  timeElapsed = context.workspaceState.get("totalElapsedSeconds") || 0;
  timeActive = context.workspaceState.get("totalActiveSeconds") || 0;

  const statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100,
  );

  let tooltip = new vscode.MarkdownString("", true);
  tooltip.isTrusted = true;

  tooltip.value = buildTooltip();

  statusBarItem.text = `${formatSecondsToHHMMSS(timeActiveThisSession)} Active (Session)`;
  statusBarItem.show();

  let lastActiveTime = Date.now();
  statusBarItem.tooltip = tooltip;
  let lastPersist = 0;

  context.subscriptions.push(statusBarItem);
  const interval = setInterval(() => {
    let timeSinceActive = Date.now() - lastActiveTime;
    if (timeSinceActive < ONE_MINUTE) {
      timeActive++;
      timeActiveThisSession++;
    }
    timeElapsed++;
    timeElapsedThisSession++;

    tooltip.value = buildTooltip();

    statusBarItem.text = `${formatSecondsToHHMMSS(timeActiveThisSession)} Active (Session)`;

    if (Date.now() - lastPersist > 30000) {
      context.workspaceState.update("totalElapsedSeconds", timeElapsed);
      context.workspaceState.update("totalActiveSeconds", timeActive);
      lastPersist = Date.now();
    }
  }, 1000);

  context.subscriptions.push({
    dispose: () => {
      clearInterval(interval);
      context.workspaceState.update("totalElapsedSeconds", timeElapsed);
      context.workspaceState.update("totalActiveSeconds", timeActive);
    },
  });

  const markActivity = () => {
    lastActiveTime = Date.now();
  };

  const listeners = [
    vscode.window.onDidChangeTextEditorSelection(markActivity),
    vscode.workspace.onDidChangeTextDocument(markActivity),
    vscode.window.onDidChangeActiveTextEditor(markActivity),
    vscode.workspace.onDidSaveTextDocument(markActivity),
    vscode.window.onDidChangeWindowState((state) => {
      if (state.focused) {
        markActivity();
      }
    }),
  ];

  listeners.forEach((listener) => context.subscriptions.push(listener));
}

function formatSecondsToHHMMSS(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  const pad = (num: number) => String(num).padStart(2, "0");

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function buildTooltip(): string {
  return `### Coding Stats
**Active (Session):** ${formatSecondsToHHMMSS(timeActiveThisSession)}  
**Elapsed (Session):** ${formatSecondsToHHMMSS(timeElapsedThisSession)}  
**Active (Total):** ${formatSecondsToHHMMSS(timeActive)}  
**Elapsed (Total):** ${formatSecondsToHHMMSS(timeElapsed)}
`;
}
