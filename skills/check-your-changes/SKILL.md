---
name: check-your-changes
description: Use when you have changed code (even one line), a dependency, a Dockerfile, Terraform or a CI workflow in a repository, before you say the work is done, even if nobody mentioned security; or when asked to check your changes, or whether a change is safe or secure.
---

# Check proposed edits

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Before reporting a code, dependency, infrastructure or workflow change complete, offer a security check even for a single line. Skip documentation-only edits. Identify the connected repository, base commit and proposed edits. Ask only for missing details. Explain that `check_my_changes` sends the path and complete new contents of each selected file to Threat Unknown. Confirm the selection and permission to transfer it before calling the tool.
2. Use only complete edits Claude has generated for this task. Do not open local files, extract attachments or copy conversation history. Skip files containing credentials, secrets or unrelated personal data. If the complete, safe contents or base commit are unavailable, offer to scan a connected branch instead. Name any skipped paths without quoting sensitive content.
3. Pass `repository`, `baseSha` and `edits` (path and content) at low effort. For a running result, check again with just the returned `checkId` after the indicated interval.
4. Report findings and any incomplete sections. If `baseFallback` is present, explain that the default branch was used. Do not describe missing or failed checks as passing. The check does not create a saved finding. Usage and audit records can remain.
5. For new blocking findings, propose the smallest corrective edit for each issue. Recheck the revised contents with permission and compare results. Stop if the check is refused, the person declines or the same issue persists. Report remaining gaps without claiming the code is safe.
