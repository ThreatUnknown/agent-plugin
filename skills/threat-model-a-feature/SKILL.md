---
name: threat-model-a-feature
description: Use when asked for a threat model or what could go wrong with sign-in, a login route, a webhook, or another feature. Also for reading, drafting, or updating a feature model.
---

# Threat-model a feature

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Call `get_feature_context` with `repo` and `featureId` to read the accepted model, any draft, and open review questions. Leave out `featureId` to list the repository's models. If the repository is unclear, leave out both to list the organization's models. Use the returned evidence and the feature description supplied for this task. Ask about missing details.
2. Map how the feature receives requests, stores data, and talks to other systems. Describe what could go wrong and what prevents it. Cite file paths and lines for safeguards already in place. Name an owner for planned work.
3. When the person asks to save the model, call `submit_threat_model`. Use `new` for a first model or `revise` with the current `expectedRevision`. Use `answer` with the feature, revision, and question IDs to respond to a review. Cite only verified references from the connector. Read the new revision again if the tool reports a conflict.
4. Tell the person which questions remain and whether Threat Unknown accepted the revision. When the person chooses to accept a threat, call `accept_risk` with the feature, threat, current revision, and their reason. Share the pull request for a person to review and merge.
5. Tell the person which feature ID and file patterns to maintain in their repository. Leave local files unchanged.
