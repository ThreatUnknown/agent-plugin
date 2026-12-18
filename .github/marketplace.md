# Marketplace releases

Edit only `main` through pull requests. Keep the repository root usable for other clients. The Claude directory reads the root of `codex/claude-directory-bundle`. GitHub Actions maintains that branch after checks pass on main. Each generated commit names its source SHA and keeps the existing release history. Revert a change on main to roll it back. An unchanged bundle creates no commit.

## Claude Directory

- Edit trigger descriptions in `skills/<name>/SKILL.md` for every client. The package, triage and penetration test skills also share their bodies. For other skills edit the connector-only body under `.github/claude/<name>.md` alongside the local workflow. A new skill needs a connector body or an explicit review for inclusion in the shared set.
- Update the matching version in all three manifests when shipping changes. The build uses the Claude manifest, shared logo, MCP configuration, license and the directory README. Keep commands, local file access and credentials out of the directory bundle.
- Run `node .github/scripts/test-claude.mjs` and `bash .github/scripts/test-release.sh`. To inspect the result, run `node .github/scripts/build-claude.mjs /tmp/tu-claude-bundle` with a new destination and `claude plugin validate /tmp/tu-claude-bundle`. Check Anthropic's policy and scan results after GitHub Actions publishes the branch.
- The separate MCP connector listing uses the production URL in `.mcp.json` and the same Claude organization as the bundle. Refresh its tool inventory after metadata changes.

## OpenAI

Publish a GitHub release or prerelease from the commit with the matching manifest version. The Check plugin workflow builds and validates the tagged source, then attaches `threat-unknown-openai.zip` to that release. A retry leaves an existing release asset intact. Publishing a tag alone or saving a draft does not trigger the upload.

Download the [latest stable OpenAI ZIP](https://github.com/ThreatUnknown/agent-plugin/releases/latest/download/threat-unknown-openai.zip) or choose the asset on a specific release. GitHub's automatic source archives lack the generated OAuth settings. Upload the OpenAI ZIP to the [existing public directory draft](https://platform.openai.com/plugins) for skills, listing or asset changes. Hosted tool changes use OpenAI's MCP scans after initial publication.

To build the OpenAI submission ZIP locally, use Node 22 and `zip`.

```sh
node .github/scripts/build-openai-package.mjs /tmp/threat-unknown-openai.zip
```

The ZIP includes the production MCP connection and shared skills. The build adds OpenAI's OAuth settings to the ZIP's `mcp.json` using the production issuer's `/.well-known/oauth-authorization-server` metadata. The GitHub package retains the portable MCP manifest for other clients.

Before requesting review, sign in from a fresh installation of each client using a dedicated Threat Unknown account with a seeded organization and connected sample GitHub repository. Run the prompts in `plugin.json` against the sample data and capture the walkthrough. Verify the listing's support, privacy, and terms links are publicly accessible and cover the plugin.

In OpenAI's Plugins dashboard, use the verified business identity, upload the ZIP, complete the domain challenge, and scan the connected tools. Enter the demo credentials, any fixture identifiers, and the walkthrough URL in the private review form. The demo account must work without a one-time code or a sign-in approval from our team.

## Gemini CLI

Keep the public repository topic `gemini-cli-extension` and the root manifest on main for [gallery discovery](https://geminicli.com/docs/extensions/releasing/). Gemini CLI 0.74.1 treats a single generic release attachment as the extension. An OpenAI-only ZIP breaks a default install. The workflow uploads the Gemini ZIP first, then the OpenAI ZIP. With both present Gemini CLI uses the tagged source archive. Keep the tag and manifest versions aligned. After publishing, test the README command in a clean profile and verify all skills and the hosted server.

## Google Antigravity

Keep the native manifest in `.antigravity-plugin/plugin.json` and the hosted MCP configuration in `mcp_config.json`. The short alias `tu` leaves room for tool names. The skills and logo are shared with the other clients.

Run `agy plugin validate .` and `agy plugin install .` from a clean checkout. Check `agy plugin list` for ten skills and one MCP server. Only the [documented multi-client warnings](https://antigravity.google/docs/build-plugins/) for the shadowed root plugin.json and ignored .mcp.json and mcp.json are expected. Test sign-in and a read-only findings request before submitting the [partner form](https://forms.gle/2EX5RFYPoJe1UgxR9). Use the marketplace install command only once Google lists the plugin.
