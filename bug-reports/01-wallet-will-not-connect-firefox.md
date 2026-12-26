# Illustrative bug report: wallet will not connect in Firefox

**Status:** Draft for reproduction — not an official TensorPass report.

## Severity
P2 — connection blocked on a documented browser path.

## Environment
Firefox stable, Windows or macOS, AI Wallet from Firefox Add-ons, public AI Connect example, and the tested AI Connect version.

## Summary

A visitor reports that the connect action does not complete in Firefox.

## Evidence to collect

- Firefox version and operating system
- AI Wallet installation source and version
- Whether an AI account is already connected
- Whether the approval window opened and closed
- Console output with credentials and recovery words removed

## Reproduction plan

1. Use a clean Firefox profile and the documented AI Connect example.
2. Install the Firefox Add-ons wallet path described in the public README.
3. Connect an account, open the example page, and record the connect-window behaviour.
4. Repeat without an existing approval to separate first-connect from reconnect behaviour.

## Expected / actual

Expected: the page can request approval and receive the connected state. Actual: the report is not verified until the steps above produce the same result.

## Steps to Reproduce
Use a clean Firefox profile, install the documented wallet path, open the example, start connection, and repeat once after approval state is cleared.

## Expected
The page requests approval and receives the connected state.

## Actual
The connection does not complete in the illustrative scenario; reproduction is still required.

## Workaround
Allow popups, retry in a clean profile, and compare with a supported Chromium browser.

## Escalation boundary

Escalate only with a reproducible trace and a comparison against the supported example. Do not call this a fixed product bug from the report alone.
