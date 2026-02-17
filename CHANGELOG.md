# Change Log

All notable changes to this project will be documented in this file.

## [0.0.1] - 2026-02-16

### Added

- Initial release of Active Timer extension
- Status bar item displaying active coding time for the current session
- Automatic tracking of:
  - Active coding time
  - Total elapsed time
- Session tracking for:
  - Active time
  - Elapsed time
- Persistent storage of total time using `workspaceState`
- Tooltip with detailed statistics:
  - Active (Session)
  - Elapsed (Session)
  - Active (Total)
  - Elapsed (Total)

### Activity Detection

- Activity triggered by:
  - Text editor selection changes
  - Document edits
  - Active editor changes
  - File saves
  - Window focus events

### Persistence

- Automatic save of total timers every 30 seconds
- Final state saved on extension dispose
