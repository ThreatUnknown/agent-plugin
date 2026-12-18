---
name: fix-a-finding
description: Use when someone requests a fix or a preview for a Threat Unknown finding.
---

# Preview or request a fix

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Use `list_findings` to identify the requested finding. Share an existing fix pull request or active session instead of starting another.
2. Call `get_suggested_fix` for the finding. Summarize the proposed change and the returned fix preference. Stop here for a preview.
3. For `never` (Report only), explain how the person can fix the issue. Leave the repository unchanged.
4. For `on_request` or `automatic`, check `get_credit_balance`. Explain the cost, target repository and proposed change. Ask before calling `request_fix` and share the resulting status or pull request. Leave the merge to a reviewer.
5. Call a fix pending until it merges and a later scan or `list_findings` confirms resolution.
