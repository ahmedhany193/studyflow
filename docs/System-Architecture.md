# StudyFlow architecture · #26
[System](diagrams/System-Architecture.svg) · [Components](diagrams/Component-Diagram.svg) · [Deployment target](diagrams/Deployment-Diagram.svg)

The diagram rows follow the main data path. The static client authenticates with Supabase. The browser holds a session and an in-memory snapshot. Untrusted clients use only the publishable key. SQL policies, foreign keys and RPC transactions protect the data boundary. Migration reads the original browser origin on request. Exports are private downloads. Restores replace only the current account's records on confirmation. Concurrent edits are not synchronized live. Refresh before editing on another device.

GitHub Actions tests changes and publishes static assets from successful main runs when Pages is configured. Deployment is a target until verified in #30. Cross-check the actual URL, workflow and provider before merging.
