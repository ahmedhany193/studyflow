# StudyFlow — CSCI313 Phase 2
A personal assignment planner built with HTML, CSS, JavaScript, Supabase Auth and PostgreSQL.

## Features
Account access, assignment creation and completion, editing/deletion, notes, subjects, priority, search, combined filters, weekly deadlines and overdue tracking. The accompanying delivery includes JSON export/import, which requires database/16-restore.sql before use.

## Local setup
1. Use Node.js 22 for the test suite and Python 3 for the local server.
2. For a new Supabase project, follow [database setup](docs/Database.md). Apply database/schema.sql, database/10-edit.sql, and database/16-restore.sql in that order. Existing team databases need only migrations not already applied.
3. Set js/config.js to the team's Project URL and public publishable key.
4. From the repository root run `python -m http.server 8000` and open http://localhost:8000. Keep the terminal running.
5. Configure Supabase Auth redirect URLs for the actual local and published origins. Create an account, confirm email when required and sign in.

## Tests
Run `npm test`, or `npm.cmd test` in Windows PowerShell. No npm dependency installation is required. See [test plan](docs/Test-Plan.md) and [test results](docs/Test-Results.md).

## Hosting status
The published URL has not been verified in this preparation environment. Obtain it from the successful GitHub Pages deploy job and record it in [deployment evidence](docs/Deployment.md). GitHub Actions publishes main only after tests succeed and PAGES_READY is true.

## Engineering documentation
[SRS](docs/SRS.md) · [Architecture](docs/System-Architecture.md) · [Technical guide](docs/Technical-Documentation.md) · [Diagrams](docs/diagrams/) · [Agile](docs/agile/) · [CI/CD](docs/CI-CD.md).

## Contributions
| Member | Features and responsibilities | Merged implementation evidence |
|---|---|---|
| Ahmed Hany | Notes, subjects, requirements, Agile and architecture | #42, #43, #31, #32 |
| Omar Mohsen | Database, edit/delete, export/import, class model and testing | #34, #35, #40; export/import pending integration |
| Shorouk | Search, filters, use cases and activities | #37, #38 |
| Mariam | Priority, weekly dashboard, sequence model and CI/deployment | #36, #39, #41, #33 |

## Limitations
Cloud operations require network access. Refresh to load changes from another device. Legacy migration needs the original browser origin. Backups contain personal data. Database migrations, live operation and two-account isolation require independent verification.
