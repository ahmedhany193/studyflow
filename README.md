# StudyFlow · Student Assignment Planner

**CSCI313 Software Engineering** · [Run locally](#run-locally) · [Testing](#testing) · [Deployment](#deployment) · [Design and documentation](#design-and-documentation)

StudyFlow helps students decide what to work on next. A student can see upcoming deadlines, find an assignment by a phrase in its notes, and check how much of the week's work is complete.

**Live application:** Publication is pending verification. Follow the [Pages release](https://github.com/ahmedhany193/studyflow/actions/workflows/ci.yml) and [hosting issue #30](https://github.com/ahmedhany193/studyflow/issues/30) for the deployment status. The [recorded main run](https://github.com/ahmedhany193/studyflow/actions/runs/51275373404) passed tests and skipped deployment.

## Features

| Student goal | What StudyFlow does |
| --- | --- |
| Keep a personal planner | Sign up with email and password, sign in on another device, or sign out of the current session. |
| Manage assignments | Create, edit, complete, reopen and delete tasks. Each task has a title, subject, due date, priority and optional notes. Deletion requires confirmation. |
| Organize subjects | Create and rename subjects. Renaming updates linked assignments. A subject in use cannot be removed. |
| Find work | Search titles, subjects and notes. Combine status, subject, priority and exact deadline filters. Reset clears the filters and search. |
| Plan the week | Track Saturday–Friday completion, daily counts, overdue work and the next five pending deadlines. Tasks due on the same day are ordered by priority. |
| Move or recover data | Copy legacy Phase 1 tasks or export and restore a versioned JSON backup. |

## Run locally

Use a modern browser with internet access for Supabase and its JavaScript client, Python 3 for the local web server, and Node.js 22 with npm for the test suite. No frontend build or npm install is required.

```sh
git clone https://github.com/ahmedhany193/studyflow.git
cd studyflow
python -m http.server 8000 --bind 127.0.0.1
```

On macOS or Linux, use `python3` if needed. Open [the local planner](http://127.0.0.1:8000/) and keep the terminal running. Use a second terminal for tests. If you already have a clone, update `main` before starting the server.

### Configure Supabase

For an existing team project, check which scripts have already run. Apply only missing migrations. For a new project, open the Supabase SQL Editor and run the following files in order.

| Order | Script | Purpose |
| --- | --- | --- |
| 1 | [schema.sql](database/schema.sql) | Create subjects, assignments, ownership policies and the Phase 1 migration function. |
| 2 | [10-edit.sql](database/10-edit.sql) | Add the transactional assignment save function for creation and editing. |
| 3 | [16-restore.sql](database/16-restore.sql) | Add the restore function required by JSON import. |

Set `projectUrl` and `publishableKey` in [js/config.js](js/config.js) using the same project's URL and public publishable key. Keep database passwords, secret keys and service-role keys out of browser code and commits.

Enable email sign-up. In Authentication → URL Configuration, allow the actual development URL. After publishing, use the complete HTTPS application URL as the Site URL, including the repository path. Confirm the registration email if prompted, then return to the planner and sign in.

### Try the planner

1. Create a test assignment named **Submit lab report**, set a subject and a deadline this week, select High priority and add a note.
2. Reload the page. Search for a word in the note and select High. The list narrows while dashboard totals still cover all tasks.
3. Mark the task completed and check weekly progress. Reopen it, rename its subject and verify the change after reload.
4. Sign out and use a second test account. Check that the first account's assignments are absent. Sign back in to the first account to verify persistence.

### Migration and backups

**Copy Phase 1 tasks** reads `studyflow_tasks_v1` from the original browser profile, protocol, hostname and port. For example, localhost and 127.0.0.1 have separate browser storage. Confirm the destination account first. The copy skips existing IDs and keeps the original local records.

**Export JSON** downloads the current account's subjects and assignments. **Import JSON replaces that account's planner after confirmation.** Export a fresh backup first. Use disposable data when testing restore. The client validates the file before confirmation, and PostgreSQL applies the replacement in one transaction.

## Architecture

```mermaid
flowchart TD
    UI[Browser · HTML and CSS] --> JS[JavaScript planner]
    JS --> Auth[Supabase Auth]
    JS --> API[Supabase data API and RPCs]
    API --> DB[(PostgreSQL with row-level security)]
    JS --> Backup[Local JSON backup]
```

Phase 1 stored tasks in the browser. Phase 2 stores assignments and subjects in PostgreSQL. The client holds a snapshot in memory and keeps the authentication session in tab storage. After a successful write it reloads tasks and subjects, then redraws the list and dashboard.

| Location | Responsibility |
| --- | --- |
| [index.html](index.html) and [css](css/) | Page structure and responsive layout |
| [main.js](js/main.js), [planner.js](js/planner.js), [features.js](js/features.js) | Session changes, rendering and feature registration |
| [database.js](js/database.js) and [database](database/) | API calls, schema, SQL functions and database checks |
| [data-transfer.js](js/data-transfer.js) | Backup validation, downloads and confirmed import |
| [tests](tests/) | Node unit and cross-module tests |
| [docs](docs/) | Requirements, design, Agile tracking and verification evidence |

## Testing

From the repository root run `npm test` or `npm.cmd test` in Windows PowerShell. To run only the integration cases, use `node --test tests/integration.test.js`.

The [recorded local run](docs/Automated-Test-Run.txt) passed **42 tests** with zero failures. The suite exercises JavaScript logic and test doubles. Live database access and browser behavior require separate checks.

Use a test project with two confirmed test accounts for [database isolation checks](database/check.sql) and the [restore rollback probe](database/27-rollback.sql). Run the latter after applying the restore migration. Follow the [test plan](docs/Test-Plan.md) and record actual outcomes in [test results](docs/Test-Results.md).

## Deployment

The [GitHub Actions workflow](.github/workflows/ci.yml) runs the Node suite and checks JavaScript syntax on pushes, pull requests and manual runs. The deploy job requires successful tests, a non-PR run on `main`, and the repository variable `PAGES_READY` set to `true`.

1. Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
2. Under **Settings → Secrets and variables → Actions → Variables**, create the repository variable `PAGES_READY` with value `true`.
3. Open **Actions → StudyFlow CI and Pages → Run workflow**, select `main` and start the run.
4. Check both **tests** and **deploy**. The published artifact contains only `index.html`, `css/` and `js/`. SQL migrations must be applied separately.
5. Open the HTTPS URL from the successful deployment, configure Supabase Auth, and repeat the planner checks on desktop and mobile. Record the URL and revision in the [deployment log](docs/Deployment.md).

If the planner loads but saving or restoring reports a missing function, verify that the client points to the project where the matching SQL migration ran. If a write succeeds but refreshing fails, reload before retrying.

## Design and documentation

- [Requirements and scope](docs/SRS.md) · [Technical guide](docs/Technical-Documentation.md) · [Database setup](docs/Database.md)
- [System architecture](docs/System-Architecture.md) · [Components](docs/diagrams/Component-Diagram.svg) · [Deployment model](docs/diagrams/Deployment-Diagram.svg)
- [Use cases](docs/diagrams/Use-Case-Description.md) · [Activities](docs/diagrams/Activity-Description.md) · [Classes](docs/diagrams/Class-Description.md) · [Sequences](docs/diagrams/Sequence-Description.md)
- [Product backlog](docs/agile/Product-Backlog.md) · [Milestones](docs/agile/Milestones.md) · [Progress log](docs/agile/Progress-Log.md) · [CI/CD](docs/CI-CD.md)

## Team and GitHub workflow

Start each issue from updated `main` on a dedicated branch. Commit focused changes, open a pull request with the issue number and test evidence, review the diff and checks, then merge and update the backlog.

| Team member | Responsibilities | Related pull requests |
| --- | --- | --- |
| Ahmed Hany | Notes, subjects, SRS, Agile tracking, architecture and technical documentation | [#42](https://github.com/ahmedhany193/studyflow/pull/42), [#43](https://github.com/ahmedhany193/studyflow/pull/43), [#44](https://github.com/ahmedhany193/studyflow/pull/44), [#45](https://github.com/ahmedhany193/studyflow/pull/45), [#48](https://github.com/ahmedhany193/studyflow/pull/48), [#50](https://github.com/ahmedhany193/studyflow/pull/50) |
| Shorouk | Search, filters, use cases and activity diagrams | [#37](https://github.com/ahmedhany193/studyflow/pull/37), [#38](https://github.com/ahmedhany193/studyflow/pull/38), [#46](https://github.com/ahmedhany193/studyflow/pull/46), [#47](https://github.com/ahmedhany193/studyflow/pull/47) |
| Mariam | Priority, weekly reporting, sequence diagrams and delivery workflow | [#33](https://github.com/ahmedhany193/studyflow/pull/33), [#36](https://github.com/ahmedhany193/studyflow/pull/36), [#39](https://github.com/ahmedhany193/studyflow/pull/39), [#41](https://github.com/ahmedhany193/studyflow/pull/41), [#49](https://github.com/ahmedhany193/studyflow/pull/49) |
| Omar Mohsen | Database integration, editing and deletion, class model, backups and test coordination | [#34](https://github.com/ahmedhany193/studyflow/pull/34), [#35](https://github.com/ahmedhany193/studyflow/pull/35), [#40](https://github.com/ahmedhany193/studyflow/pull/40), [#51](https://github.com/ahmedhany193/studyflow/pull/51), [#52](https://github.com/ahmedhany193/studyflow/pull/52) |

The table maps project responsibilities to related work. Ahmed's account submitted PRs #46–#53. Individual authorship is available in the [commit history](https://github.com/ahmedhany193/studyflow/commits/main/).

## Limitations

Cloud operations require internet access. Refresh before editing a planner changed on another device. The weekly view uses the device's local calendar. Backups contain personal data and should be kept private.
