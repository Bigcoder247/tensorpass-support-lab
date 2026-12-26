Built with AI Connect | MCP tools: search_help_docs, check_wallet_status, create_bug_report

[TensorPass AI Connect](https://github.com/tensorpass/aiconnect)

# TensorPass Support Lab

**Live demo:** https://tensorpass-support-lab.vercel.app

This is an independent support-operations portfolio project. It shows how I turn public product documentation into clear user answers, reproducible bug reports, and useful engineering handoffs.

## What the project demonstrates

| Project area | Support skill demonstrated |
| --- | --- |
| 15 source-linked FAQs | Explain a technical product in plain language |
| No-login Support Copilot | Ask clarifying questions, remember context, and give one sensible next step |
| Browser and device guidance | Check documented compatibility before guessing |
| Five reproducible bug reports | Capture environment, steps, expected result, actual result, and workaround |
| Help-center articles | Turn repeated questions into self-service documentation |
| Monthly insights | Identify documentation gaps and a product-level improvement |
| MCP endpoint | Expose bounded support tools without inventing data |

## Run locally

Install dependencies and run the test suite:

```bash
npm install
npm test
```

To run the page and its `/api/mcp` endpoint locally with Vercel’s development server:

```bash
npm start
```

Then open the local URL shown by Vercel. The no-login demo chat is available immediately and uses the repository’s FAQ and MCP tools.

## AI Connect configuration

The deployed page includes a public TensorPass site key and one AI Connect Web Component. The no-login Support Copilot remains available for immediate testing, while the AI Connect mode uses the visitor’s own connected AI account and reads this project’s tools through `/api/mcp`.

If a connected provider is temporarily unavailable, the page replaces the widget’s raw failure panel with a calm fallback to the working Support Copilot. It does not pretend the provider answered.

The site key is public client configuration, not a provider secret. No ChatGPT, Claude, or OpenAI provider key is stored in this project. The support MCP endpoint is `/api/mcp`.

## MCP tools

- `search_help_docs` returns ranked matches from `data/faqs.json`.
- `check_wallet_status` returns the documented browser/device guidance from `data/wallet-status.json`; it is reference data, not live telemetry.
- `create_bug_report` returns a structured **draft for review**. It does not persist a ticket, open a GitHub issue, or send a message.

## Project structure

```text
tensorpass-support-lab/
├── README.md
├── index.html
├── support-tools.mjs
├── package.json
├── api/mcp.js
├── data/                  # FAQ, status, and ticket reference records
├── bug-reports/           # reproducible support report examples
├── help-center/           # customer-facing support articles
├── monthly-insights.md    # support analysis and product request
└── tests/                 # helper and employer-question regression tests
```

## Boundaries

- Never request passwords, recovery words, provider API keys, or private wallet data.
- Never describe reference status data as live telemetry.
- Never describe a proposed fix as merged or verified.
- Never open an external issue automatically from the draft-report tool.
- Keep customer evidence minimal and scrubbed of secrets.

This project is designed to be easy for an employer to inspect: the UI, docs, tests, and tool behavior all state what is real, what is reference data, and what still requires configuration.
