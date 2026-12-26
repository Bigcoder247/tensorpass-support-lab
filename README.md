Built with AI Connect | MCP tools: search_help_docs, check_wallet_status, create_bug_report

[TensorPass AI Connect](https://github.com/tensorpass/aiconnect)

# TensorPass Support Lab

**Live demo:** https://tensorpass-support-lab.vercel.app

**A support-operations companion built on TensorPass AI Connect.**

> **Portfolio note:** This is an independent project, not an official TensorPass product. It uses the public AI Connect SDK pattern, a public MCP endpoint, and visitor-owned AI accounts; it does not claim access to TensorPass internal systems.

## What this demonstrates

| What I built | Support duty it proves |
| --- | --- |
| Evidence-led knowledge base with 15 FAQs | Explain technical products in plain language and cite the source |
| Support Copilot with local search | Find the right answer quickly without inventing policy |
| Browser/device status view | Set expectations and distinguish a demo status from live telemetry |
| Reproduction-first bug reports | Give engineering a clean path from symptom to evidence |
| Draft escalation workflow | Triage, protect customer data, and hand over useful context |
| MCP server with three bounded tools | Understand how AI Connect can expose site-owned support operations |
| Automated search tests | Prove that the core support lookup is repeatable |

## Run the local demo

The page is deliberately usable without a TensorPass site key or an external AI account. Start a static server from the project folder, then open `index.html` through that server:

```bash
npm install
npm test
npx serve .
```

The browser uses the AI Connect Web Component with `/api/mcp`. The MCP server exposes the support tools from this repository, while the visitor's connected AI account performs the reasoning. A TensorPass site key must be configured in deployment for the visitor-wallet connection to be enabled.

### Deployment setting

Set the Vercel environment variable `TENSORPASS_SITE_KEY` to the public `tpk_...` key for the deployed domain. The root handler injects that value into the Web Component at request time; no provider API key is used or stored.

## MCP server

The project includes a lightweight MCP server using `@modelcontextprotocol/sdk`:

- `search_help_docs` searches the 15 FAQ records and returns source links.
- `check_wallet_status` reads illustrative browser/device status data and marks it as demo-only.
- `create_bug_report` creates a local draft incident record; it does not open a GitHub issue or send a message.

Run it over stdio with:

```bash
npm start
```

## Evidence used

The support design follows the public AI Connect README: the SDK can power chat, an answering search bar, or AI mode; the visitor's AI account is used through AI Wallet; the site can expose its own tools through MCP; and a site key plus a reachable MCP endpoint are important setup boundaries.

The onboarding opportunity is grounded in public issues [#869](https://github.com/tensorpass/aiconnect/issues/869), [#1421](https://github.com/tensorpass/aiconnect/issues/1421), and [#1383](https://github.com/tensorpass/aiconnect/issues/1383). The five files in `bug-reports/` are illustrative support drafts inspired by those documented flows, not copies of official reports.

## Screen-recording route

1. Open the Overview view and point out the evidence banner and the “what I built → what it proves” framing.
2. Open Copilot, choose “Why does chat fail every question?”, and submit it.
3. Show the answer sections: what we know, what to ask next, and when to escalate.
4. Open Knowledge base and search “site key”.
5. Open Tickets and show the demo-only status label.
6. Open Insights and explain how public issue evidence becomes a documentation recommendation.
7. Open “MCP tools” to show the three bounded tool names.

## Structure

```text
tensorpass-support-lab/
├── README.md
├── index.html
├── support-tools.mjs
├── package.json
├── data/                  # demo-only FAQ, status, and ticket records
├── bug-reports/           # reproducible illustrative report drafts
├── help-center/           # customer-facing support articles
├── monthly-insights.md    # public-evidence support analysis
└── tests/                 # search and draft-report tests
```

## Boundaries I would keep in a real support queue

- Never request passwords, recovery words, API keys, or private wallet data.
- Never call illustrative status data live telemetry.
- Never describe a proposed fix as merged or verified.
- Reproduce against a supported example before escalating.
- Keep customer evidence useful, minimal, and scrubbed of secrets.

This demo is ready for review.
