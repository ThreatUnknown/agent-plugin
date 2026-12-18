---
name: before-you-merge
description: Use when someone asks about Threat Unknown security results before merging a pull request.
---

# Check a pull request before merging

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Ask for the connected repository and the scan ID for the proposed change. Use `get_code_scan` to read that scan. If there is no scan, offer to scan the specified branch or commit as described in `scan-a-repository`.
2. Match the repository and commit to the requested change. If the match is uncertain, say which information is missing. A default branch result cannot establish the status of a pull request.
3. Explain new findings, incomplete checks and suggested fixes. An accepted risk is still a risk. A scan alone cannot establish whether the required GitHub check passed. Ask the person to verify the Threat Unknown security check on the pull request before merging.
4. Leave the merge, comments and changes to branch protection to the repository owner.
