# Active Timer

Active Timer tracks how much time you actively spend coding inside a workspace. It measures both active interaction time and total elapsed time, giving you a clearer picture of real work versus idle time.

By default, the status bar displays the active time for the current session. Hovering over it reveals a detailed breakdown of all tracked statistics.

---

## Features

### 1. Session Active Time (Default Display)

The status bar shows:

Active (Session)

This represents the amount of time you have been actively interacting with the editor since opening VS Code.

---

### 2. Session Elapsed Time

Total time since the current VS Code session started, regardless of activity.

---

### 3. Total Active Time

The accumulated active coding time stored per workspace across all sessions.

---

### 4. Total Elapsed Time

The accumulated elapsed time stored per workspace across all sessions.

---

## How Activity Is Detected

Time is counted as active when interaction occurs within the last 60 seconds. Activity includes:

- Editing text
- Changing cursor selection
- Switching active editors
- Saving files
- Returning focus to the VS Code window

If no activity occurs for more than one minute, time continues to count as elapsed but not active.

---

## Status Bar Behavior

Default display:

HH:MM:SS Active (Session)

Hover tooltip displays:

- Active (Session)
- Elapsed (Session)
- Active (Total)
- Elapsed (Total)

---

## Data Storage

- Statistics are stored locally using VS Code workspace state.
- Tracking is scoped per workspace.
- No external services are used.
- No telemetry is collected.
- No data leaves your machine.

---

## Requirements

VS Code 1.60.0 or higher.

---

## Installation

Install from the Visual Studio Code Marketplace by searching for:

Active Timer
