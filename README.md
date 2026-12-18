# Threat Unknown for Claude

Find and fix security issues in your code. Check proposed edits, scan connected GitHub repositories, check packages and preview fixes. Request a fix pull request when your workspace allows it. You can also review existing penetration tests. An authorized person starts tests in the Threat Unknown portal.

## Connect

Sign in to your Threat Unknown workspace through the Claude connector. You need access to a connected repository to see its findings. If tools are missing, reconnect and start a new session. If a repository is missing, ask your workspace administrator to check its GitHub connection and your role.

## While you code

Claude can suggest a check when you change code, add a dependency, prepare to ship or review a pull request. Approve the specific files before a check sends their full contents. For changes already on GitHub, choose a branch or commit scan. These skills provide guidance. Your repository’s required checks still enforce merge policy.

## Try it

- “List my open code findings and group them by severity.”
- “Preview the suggested fix for the first dependency finding. Leave the repository unchanged.”
- “Check lodash version 4.17.20 before I add it.”

## What the plugin sends

The skills use one remote connector at `https://mcp.threatunknown.com/v1/mcp`. They contain no local scripts or hooks. They ask for permission before uploading proposed code, spending credits or making changes. They leave local commands, tests and merges to you.

A change check sends the repository, base commit, paths and **complete new contents** of the selected files. Only approve edits you can share. Keep credentials, personal records and unrelated files out of requests. For code already on GitHub, ask for a branch scan instead. Threat Unknown reads the connected repository through its GitHub integration.

Depending on the task, the service can receive package versions, rule text, threat models and reasons for risk decisions. It can look up packages, use AI providers for analysis and open pull requests on GitHub. Claude receives the requested results, which may contain code, findings or links. Threat Unknown keeps account, assessment and audit records that can outlast a connection by more than 30 days. See the [privacy policy](https://portal.threatunknown.com/privacy) for recipients, retention and deletion requests.

[Documentation](https://github.com/ThreatUnknown/agent-plugin#readme) · [Support](https://threatunknown.com/contact)
