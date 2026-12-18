---
name: before-you-commit-push-or-deploy
description: Use when preparing to commit, push, open a pull request, deploy or release code, including one-line changes and work already committed.
---

# Check code before release

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Before a commit, push, pull request or deployment, check whether a complete result covers the exact proposed edits or revision. Reuse it only if nothing has changed. For proposed edits follow `check-your-changes`. For an existing remote revision follow `scan-a-repository`.
2. Report blocking findings and incomplete checks before recommending release. Suggest a correction and a recheck. Do not recommend proceeding on an unchecked or failing result.
3. After a push, offer to scan the pushed branch before the pull request opens. Leave commits, pushes and deployments to the person.
