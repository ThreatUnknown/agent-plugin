---
name: pen-test-status
description: Use when asked about a penetration test or pen test, "is the pen test done", "what did the test find", "how is the security test going", to start a pen test or "test my app for vulnerabilities", to see test runs or a run report, or to stop, cancel, or halt a test that is running.
---

# Pen tests

Follow `threat-unknown-safety`.

1. Call `get_pentest_run` without a `runId` to see the organization's runs, newest first, with each run's status and repository.
2. For one run's report and its findings, call `get_pentest_run` with its `runId`. Pen test findings also appear in `list_findings` with area `pentest`; use `fix-a-finding` to fix one.
3. Confirm the run and ask for approval to stop it. Only then call `stop_pentest_run` for that run and report the status the tool returns.
4. Start a test only when the person asks for one. First call `get_credit_balance`, tell them which repository and effort you will use and that it uses credits, and ask for approval. Then call `start_pentest_run`. The effort is quick unless they choose another. It tests a copy of the app in Threat Unknown's sandbox, never a live site, and one test runs per organization at a time. Tell them the credit limit it returns.
5. Giving or revoking consent for a target, saving test logins, and testing a fix again are done in the Threat Unknown portal by a person. Tell the person that when they ask, and do not try another way.
