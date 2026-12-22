# StudyFlow · Database integration · #28

## Setup
Use one new Supabase project for the team. Keep its database password private. In SQL Editor run database/schema.sql once as the project owner. The script creates new tables and policies in one transaction. It does not reset an existing project. If an object already exists, inspect the project before retrying.

Enable email sign-up with confirmation. Set the Auth Site URL to the exact Live Server origin (for example http://127.0.0.1:5500/). When deploying, configure the live site URL and permitted development redirects. In js/config.js set projectUrl to the Supabase project URL and publishableKey to its sb_publishable_... key. These client values are public. Never include a password, secret key, service_role key, session token or private configuration in a commit.

Serve the repo root through VS Code Live Server. The browser needs internet access for Supabase and the Supabase JS v2 CDN. Use localhost, loopback or HTTPS for crypto.randomUUID. Reload after editing config. Sign up with an email you control and a strong unique password, confirm by email and sign in on the original tab. The confirmation redirect does not automatically log in the app. The SDK keeps the session in sessionStorage for this tab. Sign out on shared devices.

## Data path
main.js handles authentication and reloads. form.js validates task input. task-status.js handles completion. database.js wraps the authenticated API. storage.js keeps only the current in-memory view for the existing list and dashboard. The database enforces ownership for each operation, including direct API requests. One subject belongs to one account. Its name is unique within that account ignoring case. An assignment references a subject with the same owner. A referenced subject cannot be deleted. Assignment IDs are unique per owner. Notes and priority are reserved for #11 and #13. Edit and delete controls belong to #10.

## Legacy data
Open Phase 2 on the exact original browser profile, scheme, hostname and port. Check the account email before selecting Copy Phase 1 tasks. The app reads studyflow_tasks_v1 only on request, validates the array and asks before sending. Cancel sends nothing. Existing IDs are skipped, never overwritten. The RPC uses one transaction and leaves the local source untouched. Missing notes and priority default to empty and Medium. The old data has no recorded owner. Only migrate your own tasks. A different browser or origin cannot access the original data.

## Verification
1. Run npm test (Windows PowerShell can use npm.cmd test). The three prior storage tests were adapted to the in-memory view and migration. The seven database tests use local validation and test doubles. They do not exercise PostgreSQL.
2. Create two dedicated test accounts. As A add a task, complete it, reload, reopen it and check dashboard totals. Sign out and verify that the old form, list and counts are cleared. B must not see A's records. Try using the same subject name in both accounts.
3. In SQL Editor run database/check.sql separately. It simulates the first two users and rolls back its temporary records. Expect no errors. If an error occurs, stop and record it. Never disable RLS to fix an error.
4. Test cancel and retry of migration on disposable Phase 1 records. Check that a retry reports skipped IDs. Test a failed write while offline, reconnect and reload before retrying.
5. Record actual test results in the PR. Check Actions and request Ahmed's review before merge.

References: https://supabase.com/docs/guides/database/postgres/row-level-security and https://supabase.com/docs/guides/api/api-keys
