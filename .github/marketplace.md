# Marketplace releases

Use the repository root for the Claude plugin bundle and Cursor plugin. Claude's separate MCP connector listing should use the same production URL as `.mcp.json` and belong to the same Claude organization as the bundle.

Build the OpenAI submission ZIP with Node 22 and `zip`:

```sh
node .github/scripts/build-openai-package.mjs /tmp/threat-unknown-openai.zip
```

The ZIP includes the production MCP connection and shared skills. The build adds OpenAI's OAuth settings to the ZIP's `mcp.json` using the production issuer's `/.well-known/oauth-authorization-server` metadata. The GitHub package retains the portable MCP manifest for other clients.

Before requesting review, sign in from a fresh installation of each client using a dedicated Threat Unknown account with a seeded organization and connected sample GitHub repository. Run the prompts in `plugin.json` against the sample data and capture the walkthrough. Verify the listing's support, privacy, and terms links are publicly accessible and cover the plugin.

In OpenAI's Plugins dashboard, use the verified business identity, upload the ZIP, complete the domain challenge, and scan the connected tools. Enter the demo credentials, any fixture identifiers, and the walkthrough URL in the private review form. The demo account must work without a one-time code or a sign-in approval from our team.
