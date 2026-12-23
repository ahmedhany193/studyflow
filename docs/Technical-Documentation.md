# Technical guide · #19
## Request lifecycle
index.html loads the Supabase JS v2 CDN and js/main.js. Auth events clear the in-memory view, reset forms and load the signed-in owner's tasks and subjects. js/config.js contains public coordinates only. database.js maps SQL date and subject columns to UI objects. storage.js keeps the visible snapshot. task-list.js renders text nodes and dashboard.js computes totals independently of filtering.

## Feature modules
planner.js supplies hooks registered through features.js. form.js validates title, subject and date and passes notes and priority to save_assignment. edit-delete.js keeps the ID on edit and requires deletion confirmation. task-status.js updates the completed flag. subjects.js uses database uniqueness and a same-owner foreign key. search.js matches title, subject or notes. filters.js intersects status, subject, priority and exact date. weekly-dashboard.js uses local dates, excludes completed tasks from overdue counts and displays up to five upcoming items sorted by date then priority.

## Persistence and recovery
Apply schema.sql once, 10-edit.sql for the transactional save RPC and 16-restore.sql for confirmed replacement. Use authenticated calls only. The database derives ownership and enforces RLS. Phase 1 migration skips existing IDs. data-transfer.js validates JSON version 1 with subject names and assignment IDs, titles, subjects, dates, notes, priority and status. The restore RPC recreates subject IDs by name and preserves assignment IDs. It rolls back on SQL errors. Use one active editing tab, refresh before backup, and retain an export before restore. Network errors can leave the client unsure whether a write completed. Reload before retrying.

## Maintenance
Keep feature branches small. Run the test plan and live account checks after changing any policy or schema. Never publish private credentials, personal backups or test emails. See CI-CD.md and Deployment.md for job gates and recovery. See diagrams/ and System-Architecture.md for models.
