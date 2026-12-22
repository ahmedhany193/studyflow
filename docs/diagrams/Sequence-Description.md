# Sequence diagrams
Each view assumes an authenticated student. A denied write or network failure reports an error without claiming success.

## [Create assignment](sequence/01.svg)
Enter title, subject and date. Save task and resolve subject. Refresh list and totals. Alternative path — show validation error.

## [Edit or delete](sequence/02.svg)
Choose a task and action. Update fields or delete own row. Refresh the planner. Alternative path — keep current task.

## [Complete or reopen](sequence/03.svg)
Select a status button. Persist the opposite status. Refresh counts and label. Alternative path — report denied update.

## [Manage subjects](sequence/04.svg)
Create, rename or remove. Persist subject change. Reload subject choices. Alternative path — show name or link error.

## [Search and filter](sequence/05.svg)
Type query and select filters. Render matching tasks. Keep global totals unchanged. Alternative path — show empty state.

## [Backup and restore](sequence/06.svg)
Choose export or JSON restore. Download file or restore atomically. Show result or rollback error. Alternative path — keep original data.
Export serializes the current snapshot locally. Only a validated, confirmed import invokes the transactional restore function.

## [Weekly dashboard](sequence/07.svg)
Read all student assignments. Count daily deadlines and progress. List upcoming and overdue totals. Alternative path — show zero progress.