# Marketplace releases

Edit only `main` through pull requests. Keep the repository root usable for other clients. The Claude directory reads the root of `codex/claude-directory-bundle`. GitHub Actions maintains that branch after checks pass on main. Each generated commit names its source SHA and keeps the existing release history. Revert a change on main to roll it back. An unchanged bundle creates no commit.

## Claude Directory

- Edit trigger descriptions in `skills/<name>/SKILL.md` for every client. The package, triage and penetration test skills also share their bodies. For other skills edit the connector-only body under `.github/claude/<name>.md` alongside the local workflow. A new skill needs a connector body or an explicit review for inclusion in the shared set.
- Update the matching version in all three manifests when shipping changes. The build uses the Claude manifest, shared logo, MCP configuration, license and the directory README. Keep commands, local file access and credentials out of the directory bundle.
- Run `node .github/scripts/test-claude.mjs` and `bash .github/scripts/test-release.sh`. To inspect the result, run `node .github/scripts/build-claude.mjs /tmp/tu-claude-bundle` with a new destination and `claude plugin validate /tmp/tu-claude-bundle`. Check Anthropic's policy and scan results after GitHub Actions publishes the branch.
- The separate MCP connector listing uses the production URL in `.mcp.json` and the same Claude organization as the bundle. Refresh its tool inventory after metadata changes.

## OpenAI

Build the OpenAI submission ZIP with Node 22 and `zip`:

```sh
node .github/scripts/build-openai-package.mjs /tmp/threat-unknown-openai.zip
```

The ZIP includes the production MCP connection and shared skills. The build adds OpenAI's OAuth settings to the ZIP's `mcp.json` using the production issuer's `/.well-known/oauth-authorization-server` metadata. The GitHub package retains the portable MCP manifest for other clients.

Before requesting review, sign in from a fresh installation of each client using a dedicated Threat Unknown account with a seeded organization and connected sample GitHub repository. Run the prompts in `plugin.json` against the sample data and capture the walkthrough. Verify the listing's support, privacy, and terms links are publicly accessible and cover the plugin.

In OpenAI's Plugins dashboard, use the verified business identity, upload the ZIP, complete the domain challenge, and scan the connected tools. Enter the demo credentials, any fixture identifiers, and the walkthrough URL in the private review form. The demo account must work without a one-time code or a sign-in approval from our team.
