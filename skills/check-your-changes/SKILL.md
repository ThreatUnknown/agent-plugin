---
name: check-your-changes
description: Use when someone asks Threat Unknown to check edits Claude proposed before they reach a connected repository.
---

# Check proposed edits

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Ask which connected repository, base commit and proposed edits to check. Explain that `check_my_changes` sends the path and complete new contents of each selected file to Threat Unknown. Confirm the selection and permission to transfer it before calling the tool.
2. Use only complete edits Claude has generated for this task. Do not open local files, extract attachments or copy conversation history. Skip files containing credentials, secrets or unrelated personal data. If the complete, safe contents or base commit are unavailable, offer to scan a connected branch instead. Name any skipped paths without quoting sensitive content.
3. Pass `repository`, `baseSha` and `edits` (path and content) at low effort. For a running result, check again with just the returned `checkId` after the indicated interval.
4. Report findings and any incomplete sections. If `baseFallback` is present, explain that the default branch was used. Do not describe missing or failed checks as passing. The check does not create a saved finding. Usage and audit records can remain.
