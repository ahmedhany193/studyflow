# Deployment and verification — #30
Hosting target: GitHub Pages for static assets, Supabase for Auth and PostgreSQL. [Open StudyFlow](https://ahmedhany193.github.io/studyflow/).

## Configuration
1. In repository Settings > Pages, select GitHub Actions as the source. Use an account with repository administration access.
2. Confirm js/config.js contains the team's Project URL and public publishable key. Apply schema.sql, 10-edit.sql and 16-restore.sql as applicable. Do not reset an existing database.
3. In Settings > Secrets and variables > Actions > Variables, create PAGES_READY with value true when publishing is intended.
4. In Actions > StudyFlow CI and Pages, run the workflow on main. Both tests and deploy must succeed. Copy the URL from the actual deploy job.
5. Set Supabase Auth Site URL to the verified Pages URL, including the repository path. Configure any required auth redirects. Keep the needed local redirect.
6. In a fresh browser, test sign-up, sign-in, task creation/edit/completion, notes, subjects, priority, reload, search/filter, dashboard and JSON round trip. Test two accounts for isolation. Record the deployed SHA and outcomes.

## Deployment evidence

[Open StudyFlow](https://ahmedhany193.github.io/studyflow/)

On 23 December 2026, [GitHub Actions run #94](https://github.com/ahmedhany193/studyflow/actions/runs/51278389216) passed both tests and deployment for [revision 32616a3](https://github.com/ahmedhany193/studyflow/commit/32616a34153da6c66edaa97f0c2015ab3ff9af04). The deployment job reported the URL above.

Pending checks include Supabase Auth redirects, the restore migration, persistence after reload, account isolation and desktop/mobile browser testing.

## Recovery
Revert a faulty static release through a reviewed PR. Static rollback does not roll back database changes.
