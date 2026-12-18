# Scan a connected repository

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. After a push, before a pull request, or after a fix merges, offer a check of the precise remote revision. Reuse a matching scan when possible. For an existing scan, use `get_code_scan` with its ID. For recorded findings, use `list_findings` as described in `triage-findings`.
2. For a new scan, confirm the connected repository, branch or commit, and effort. Explain that Threat Unknown will read code from GitHub. Use low effort by default. Before paid work, check `get_credit_balance`, explain the cost and obtain approval.
3. Start the requested scan once with `code_scan_repository`. Omit branch and commit only for the default branch. Use `get_code_scan` to follow progress.
4. Report the actual revision, new and resolved findings relative to the default branch, and incomplete sections. For a merged fix, verify closure against the recorded findings. Do not infer that a skipped or failed check passed.
