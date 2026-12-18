---
name: fix-a-finding
description: Use when asked to fix, patch, remediate, or resolve a security finding or vulnerability, to "fix this", "fix the critical ones", "can you fix it or should I", or after triage when the person wants something changed. Also when you are about to change code because of a Threat Unknown finding.
---

# Preview or request a fix

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Use `list_findings` to identify the requested finding. Share an existing fix pull request or active session instead of starting another.
2. Call `get_suggested_fix` for the finding. Summarize the proposed change and the returned fix preference. Stop here for a preview.
3. For `never` (Report only), or when the person prefers to make the fix themselves, propose a minimal change from the available evidence and describe how to test it. Offer to recheck revised edits with permission. Leave the repository unchanged and stop here.
4. For `on_request` or `automatic`, check `get_credit_balance`. Explain the cost, target repository and proposed change. Ask before calling `request_fix` and share the resulting status or pull request. Leave the merge to a reviewer.
5. Call a fix pending until it merges and a later scan or `list_findings` confirms resolution.
