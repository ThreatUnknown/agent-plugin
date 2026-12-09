---
name: triage-findings
description: Use when asked about security findings, vulnerabilities, security issues, anything critical, what to fix first, or to check my dependencies. Also for finding or policy decisions.
---

# Triage findings

Follow `threat-unknown-safety`.

1. For a named repository, check connected repository scope as `threat-unknown-safety` describes before you call `list_findings`. Filter findings by the requested area, such as supply chain for "check my dependencies." If the result does not identify which findings belong to the repository, direct the person to its findings in the portal.
2. Group by status. Start with open findings and put the most severe first. Explain where each issue is, why it matters, and what to change. Link to any fix pull request the result includes.
3. When the person wants a finding fixed, follow `fix-a-finding`. A later scan can show whether the finding is fixed.
4. When the person decides to accept a risk or mark a finding as a false positive, call `accept_risk` with `repo`, the `findings` object, and their reason. Copy the area and fingerprints from the result. Share the pull request for a person to review and merge before counting the finding as settled. On a pull request, a person can also comment `/tu help` to list its open findings and the commands that settle them there.

## Repository policies

Use `list_policy_packs` to see which policies a repository runs and `recommend_policy_packs` when the person asks what fits their code. After the person chooses a change, use `set_policy_packs` to open a pull request and share it for review.

The organization can also make a policy of its own: a name, Block or Warn, and rules picked from `customPolicyRules` in `list_policy_packs`. After the person chooses them, call `set_custom_policy` to open a pull request and share it for review. To change a policy, send it whole with its `id`. To delete one, send its `id` and `delete: true`. Name rules to the person by their names, not their IDs.
