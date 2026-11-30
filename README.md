# StudyFlow - CSCI313 Phase 1

Simple single-user assignment planner built with HTML, CSS, and JavaScript.

## Features
- Add assignment (title, subject, due date)
- View assignments
- Complete / reopen tasks
- Dashboard counts
- Save tasks in browser localStorage

## Run the app
Open this repository folder in VS Code and start it with the Live Server extension.
Open the URL shown by Live Server (usually http://127.0.0.1:5500).
Do not open index.html with file://.

## Run automated tests
Install Node.js LTS. Open a terminal in the repository folder and run:

```bash
npm test
```

No `npm install` is required: the tests use the built-in Node.js test runner.

## Limitations
This is a single-user app. Data is stored locally in the browser, not in a
shared server/database. Clearing browser data will remove local assignments.

## Development workflow
Issue -> feature branch -> code -> tests -> commit -> push -> PR -> review -> merge.

## Team
- Ahmed: assignment form + validation
- Shorouq: assignment list + styling
- Omar: data storage + status change
- Mariam: dashboard + integration + CI

## Phase 2
More features, fuller testing, UML, SRS, Scrum notes, and live deployment.
