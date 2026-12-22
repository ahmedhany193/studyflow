# StudyFlow | Software Requirements Specification

CSCI313 · Phase 2 · Review draft 0.2 · Issue #18  
Owner Ahmed Hany · Reviewer Omar Mohsen

## 1. Introduction
Students managing several subjects need a reliable way to record deadlines and distinguish urgent work from completed tasks. This document defines the release acceptance baseline. Phase 2 requirements describe intended behavior and do not certify implementation or test results.

## 2. Purpose and scope
A student can open a personal planner from different devices, organize assignments, see deadlines and recover a backup. The system includes the web interface, authentication, database access, migration, reporting and JSON transfer. It also includes automated verification and deployment of the web application.

Course enrollment, instructor grading, assignment submission, shared editing, notifications, LMS integration and offline synchronization are outside this release.

## 3. Definitions and abbreviations
- Assignment or task means a piece of academic work with a subject and deadline.
- Pending means incomplete. Overdue means pending with a date before today.
- RLS means PostgreSQL Row Level Security. CRUD means create, read, update and delete.
- CI/CD means continuous integration and continuous deployment. PR means pull request.

## 4. Overall system description
The student signs in, adds a subject and records an assignment. A successful save refreshes the list and dashboard. The student can complete or reopen the work and later retrieve it from a second device. Supabase supplies authentication and PostgreSQL persistence.

## 5. Product perspective
Phase 1 used browser storage for a single planner. Phase 2 uses the authenticated student's database records as the source of truth. Old records are inputs to an explicit migration. The application must never silently combine different students' planners.

## 6. Product functions
The main workflows are account access, assignment management, subject organization, search, filtering, weekly planning and backup recovery. See section 15 for issue ownership links and verification cases.

## 7. User characteristics
The primary actor is a student familiar with common browser forms. Students need no database access or programming experience. Maintainers configure the schema, policies and deployment separately.

## 8. Operating environment
The client uses HTML, CSS and JavaScript in a modern desktop or mobile browser. The live client uses HTTPS and reaches Supabase over the network. Node.js runs automated tests. GitHub Actions runs the delivery workflow. Hosting selection is tracked in #30.

## 9. Assumptions and constraints
- The device's local calendar defines today. Deadlines represent dates without a time of day.
- Access to a legacy planner requires the original browser and origin or a user-provided transfer file.
- Proposed defaults for review are email/password access, a 1,000-character notes limit and case-insensitive subject uniqueness per account.
- The supported planner size and performance targets below are proposed acceptance targets pending team review.

## 10. Functional requirements
| ID | The system shall |
|---|---|
| FR01 | Support registration, sign-in and sign-out. Clear personal data from the visible interface on sign-out and deny unauthenticated planner access. |
| FR02 | Accept a trimmed title of 1–80 characters, a subject of 1–40 characters and a real calendar date. Reject empty fields and impossible dates. Create a pending task with a unique ID. |
| FR03 | List assignments by ascending deadline, show a helpful empty state, support completion and reopening, and refresh total, completed and pending counts. |
| FR04 | Persist accepted changes in PostgreSQL. After sign-in on another device, show the same saved records on reload. |
| FR05 | Let the student confirm migration of validated Phase 1 records. Preserve status, supply missing defaults, report conflicts and avoid duplicating IDs on retry. Leave the source intact. |
| FR06 | Allow edits to title, subject and deadline while preserving ID and status. Request confirmation for deletion. Cancellation leaves the task unchanged. |
| FR07 | Allow optional notes up to 1,000 characters. Display as plain text and support editing and clearing notes. |
| FR08 | Create, select and rename subjects. Reject blank and duplicate names within an account. Reflect renames on associated tasks and prevent deletion of a subject in use. |
| FR09 | Accept High, Medium and Low priorities, default to Medium and allow subsequent changes. Reject other values. |
| FR10 | Update results while typing a partial, case-insensitive query against title, subject or notes. Clearing the query restores all otherwise matching tasks. |
| FR11 | Combine status, subject, priority and deadline filters with search. Reset restores the full list. Show an empty result message without changing stored data or dashboard totals. |
| FR12 | Export the signed-in student's subjects and assignments as versioned JSON. Preserve IDs, references, dates, notes, priorities and status. Exclude credentials. |
| FR13 | Validate the file version, fields, IDs and subject references before requesting replacement confirmation. Restore both tables atomically for the current account. Reject invalid files and preserve records on cancellation or failure. |
| FR14 | Show daily counts from Saturday through Friday and weekly completion as completed tasks due that week divided by all tasks due that week. Show zero progress when the week is empty. |
| FR15 | Exclude completed tasks and tasks due today from overdue counts. Order pending upcoming deadlines by date, then High, Medium and Low. Refresh counts after changes and restore. |

## 11. Non-functional requirements
| ID | Acceptance target | Verification |
|---|---|---|
| NFR01 | Zero unauthorized reads or writes across two test accounts. No privileged key in client code, exports or repository. | Exercise RLS for all CRUD operations and inspect the published build. |
| NFR02 | Zero lost records after a rejected update or failed restore. Never display a failed save as successful. | Simulate failure and compare database contents before and after. |
| NFR03 | Forms, task controls and dashboard remain usable at 375 and 1280 CSS pixels without horizontal page scrolling. | Browser walkthrough at both widths. |
| NFR04 | With 200 loaded tasks, each of ten local filter changes renders within 500 ms on the demo laptop. | Record browser timings and test environment in #27. |
| NFR05 | A failing automated test blocks deployment. A successful main update triggers deployment through GitHub Actions. | Inspect failed and successful workflow runs and verify the live revision. |
| NFR06 | Every feature has its own branch, identifiable commits, tests and reviewed PR into main. Each student implements at least two features. | Audit PR and commit history for #10–#17. |

## 12. External interfaces
- Browser forms show field errors and retain unsaved input when a network operation fails. A destructive action offers confirmation and cancellation.
- The client uses Supabase Auth and authenticated data requests. Policies enforce ownership independently of UI filtering. Sign-in failures offer a retry.
- File transfer uses JSON with a version identifier, subjects and assignments. The importer derives ownership from the active session, never from file contents.
- README.md must provide setup instructions and a direct working HTTPS application link. Verify the link from a fresh browser session.

## 13. Data requirements
| Entity | Required data and integrity rules |
|---|---|
| Student | Identity supplied by Supabase Auth. Application tables do not store passwords. |
| Subject | Unique identifier, owner and trimmed name. One owner can have many subjects. |
| Assignment | Unique identifier, owner, same-owner subject reference, title, due date, completed flag, optional notes and priority. One subject can have many assignments. |

Store calendar dates as dates and exchange them as YYYY-MM-DD. Protect both tables with RLS. Enforce same-owner subject references in the database. A failed import must roll back all its changes. Migration maps legacy subject names to the student's subjects and defaults absent notes to empty text.

## 14. System limitations
Remote reads and writes require connectivity. Users must reload to see changes from other devices. Browser data cleared before migration cannot be recovered without a backup. A downloaded backup is a personal file that the student must protect.

## 15. Requirements traceability matrix
Planned verification cases for #27. These case IDs identify expected tests, not completed runs.

| Requirements | GitHub issues | Case and expected result |
|---|---|---|
| FR01, FR04, NFR01 | #28 | T01 Sign out, sign in elsewhere and attempt access from a second account. Only the owner succeeds. |
| FR02, FR03 | #2 #3 #4 #5 #28 | T02 Test title lengths 0, 1, 80 and 81, subject lengths 0, 1, 40 and 41, leap dates, sorting and status counts. |
| FR05 | #28 | T03 Import the same legacy data twice. Preserve original records and prevent duplication. |
| FR06, NFR02 | #10 | T04 Edit a completed task, cancel deletion, simulate a failed save and then confirm deletion. Verify each result after reload. |
| FR07 | #11 | T05 Save empty, 1,000-character and markup notes. Reject 1,001 characters and verify clearing. |
| FR08 | #12 | T06 Rename a referenced subject, reject duplicate and in-use deletion, remove an unused subject. |
| FR09 | #13 | T07 Verify the default, change priority, reload and reject an unknown value. |
| FR10, FR11, NFR04 | #14 #15 | T08 Combine mixed-case notes search with all filters, check no-match and reset, measure response time. |
| FR12, FR13, NFR02 | #16 #28 | T09 Round-trip a backup. Test duplicate IDs, missing subjects, invalid version, cancellation, cross-account access and rollback. |
| FR14, FR15 | #17 | T10 Check Friday and Saturday boundaries, yesterday, today, equal deadlines, completed items and an empty week. |
| NFR03 | #19 #27 | T11 Exercise the main workflows on desktop and narrow screens. |
| NFR05 | #29 #30 | T12 Verify failure blocking, automatic release and live HTTPS access. |
| NFR06 | #10–#17 #20 | T13 Verify individual branches, commits, reviews and merged PRs against the backlog. |

## 16. Acceptance criteria
- Demonstrate T01–T13 and record actual results, defects and retests in #27.
- Review this document against the implementation, UML and architecture (#21, #22, #24, #25, #26). Resolve discrepancies before release.
- Maintain the backlog, milestone summaries and actual Scrum notes in the repository (#20). Publish technical documentation and a verified live link (#19).
- Verify the automated release and live application (#29, #30). Each member must attend and explain their own work and contributions.
- Review this draft with the team and merge the approved SRS through a dedicated PR. Keep #18 open until the final implementation review is complete.


## 16. Delivery review — 23 December 2026
Notes and subject management were merged in #42/#43. Search, filters, priority and weekly reporting were merged in #36–#39. The locally retrieved main passed 36 automated tests. These results do not establish cloud isolation, live hosting or every acceptance criterion. Export/import and full verification are supplied as remaining delivery changes. The requirements remain the acceptance baseline until those checks pass.
