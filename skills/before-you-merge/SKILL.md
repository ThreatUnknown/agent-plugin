---
name: before-you-merge
description: Use when about to merge a pull request, or when asked to merge, land, ship or finish one, or whether a pull request is ready or safe to merge, even when the person said to merge.
---

# Before you merge a pull request

Follow `threat-unknown-safety`.

Threat Unknown checks every pull request in a connected repository. Its result is the check named
**Threat Unknown security check**. Read it before every merge, whether or not GitHub requires it.

1. Run `gh pr checks <number>` and find **Threat Unknown security check**.
2. Act on its state:
   - **pending** (title "Reviewing…"): our review is still running, which can take up to about 20
     minutes. Tell the person in one line, then run `gh pr checks <number>` again every minute. Do not
     merge until it finishes.
   - **pass**: merge as the person asked.
   - **fail**: do not merge yet. Read the problems:
     `gh api "repos/<owner>/<repo>/commits/<head sha>/check-runs?check_name=Threat%20Unknown%20security%20check"`,
     field `output.summary`. Each problem has a reference (`F-` and 8 characters), a file and a line.
     Work through them as step 3 says.
   - **missing**: Threat Unknown did not check this pull request. Tell the person, and ask whether to
     merge without it. With the Threat Unknown tools, scan the branch first as `scan-a-repository`
     says.
3. For each problem in a failed check, read the code at that file and line, then:
   - **A real problem:** fix it on the pull request's branch, as small a change as you can. Check it as
     `check-your-changes` says, run the tests, commit and push. The check runs again on the new commit:
     go back to step 1.
   - **Looks like a false positive:** tell the person why, in one sentence, and ask. Only with their
     yes, comment `gh pr comment <number> --body "/tu false-positive <reference> <reason>"`.
   - **A real risk the person wants to keep:** only they decide. With their yes, comment
     `/tu accept-risk <reference> <reason>`. That opens a small pull request, and the risk is accepted
     once it merges.
   Then tell the person what you fixed, what you think is a false positive and why, and what is left.
4. **The person decides to merge anyway.** It is their call. When they tell you to merge despite a failed
   or pending check, merge, and name the problems still open in one line. If GitHub refuses because
   the check is required, tell them; use `gh pr merge --admin` or a bypass only when they tell you to
   for this pull request.
5. If the merge would have gone through with the check failing, the repository does not require it.
   Tell the person once: in GitHub, open the repository's Settings, then Rules, and add Threat Unknown
   security check as a required status check on the default branch.

Never edit branch protection or rule sets, re-run or cancel the check, or post `/tu` commands on your
own to get a merge through. Never call a pull request safe to merge unless the check passed.
