---
name: before-you-merge
description: Use when about to merge a pull request, or when asked to merge, land, ship or finish one, or whether a pull request is ready or safe to merge, even when the person said to merge.
---

# Check a pull request before merging

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Identify the connected repository and the proposed revision. Use `get_code_scan` with the scan ID if available. Otherwise pass just the repository to look up recent scans and read the matching result by ID. Ask only for missing details. If there is no scan, offer to scan the specified branch or commit as described in `scan-a-repository`.
2. Match the repository and commit to the requested change. If the match is uncertain, say which information is missing. A default branch result cannot establish the status of a pull request.
3. Explain new findings, incomplete checks and suggested fixes. An accepted risk is still a risk. A scan alone cannot establish whether the required GitHub check passed. Ask the person to verify the Threat Unknown security check on the pull request before merging.
4. For each blocker, follow `fix-a-finding` to preview remediation. For a suspected false positive or an accepted risk, explain the evidence and follow `triage-findings` only after the person decides. A pending exception does not clear a blocker.
5. Recheck any revised commit. Report missing, pending or failed checks explicitly. Leave the merge, comments and changes to branch protection to the repository owner.
