## Git & File Safety Rules

1. Never execute git reset, git checkout, git restore, git clean, or git revert without explicit user approval.
2. Never automatically roll back changes after implementing a task.
3. Never discard existing uncommitted changes.
4. Do not modify unrelated files.
5. After implementation, verify actual file changes using git diff and git status.
6. Never report a task as completed unless the changes exist in the working tree and verification has succeeded.
7. If verification fails, report the failure instead of silently reverting changes.
8. If an unexpected file modification occurs, stop and ask for confirmation before proceeding.
