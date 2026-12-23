# Verification plan · #27
Use docs/SRS.md section 15 as the acceptance matrix. Run npm test from the root. Use two disposable confirmed accounts on a test project. Run database/check.sql after schema.sql. Apply 10-edit.sql and 16-restore.sql before the full browser round. Preserve a disposable export. No private values in evidence.

|Case|Exercise|Expected|
|---|---|---|
|T01|SQL isolation test, logout, second account, second browser|No foreign data, same account reloads own data|
|T02|Blank and maximum title, impossible date, status toggle|Invalid values blocked, totals recalculate|
|T03|Cancel migration then import twice from original origin|Source intact and duplicate IDs skipped|
|T04|Edit completed task, cancel delete, fail network, reconnect|ID and completion retained, no fake success|
|T05|Clear notes, enter markup and 1,000 characters|Text rendered literally and boundary enforced|
|T06|Duplicate subject, rename linked subject, remove in-use subject|Reject duplicate and deletion, show new name|
|T07|Default, edit, reload priority|Medium then chosen value persists|
|T08|Search mixed case plus four filters, reset, time ten changes on 200 tasks|AND matching, stable totals, compare with SRS target|
|T09|Export, cancel restore, malformed file, valid round trip, SQL rollback test|Current account only, no partial replacement|
|T10|Friday / Saturday, completed late tasks and ties|Correct date window, totals and order|
|T11|375 and 1280 px in browser|Readable and operable, no horizontal scrolling|
|T12|Failing branch check, successful main release, fresh browser|Only successful main publishes|
|T13|Audit each student’s two feature PRs and commits|Traceable contributions|
