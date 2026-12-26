# Illustrative bug report: chat not loading on WordPress

**Status:** Draft for reproduction — not an official TensorPass report.

## Severity
P1 — customer-facing chat is unavailable.

## Environment
WordPress version, PHP version, AI Connect plugin version, theme, browser, HTTPS page URL, site-key state, and MCP path.

## Summary

The WordPress page renders without a usable AI Connect chat.

## Reproduction plan

1. Record WordPress, PHP, plugin, theme, and browser versions.
2. Confirm the Web Components or WordPress integration is enabled.
3. Confirm a site key is present and the MCP URL is reachable from the browser.
4. Check console errors and the first network request for the chat script.

## Expected / actual

Expected: the documented WordPress or Web Components integration displays a chat entry point. Actual: not verified until a clean reproduction is attached.

## Steps to Reproduce
1. Open a published WordPress page containing the AI Connect Chat block or shortcode.
2. Open the chat and submit a question that should use published content.
3. Capture the console and MCP response status with secrets removed.

## Expected
The chat entry point loads and returns an answer after the MCP endpoint responds.

## Actual
The page renders without a usable chat in the illustrative scenario; clean reproduction is required.

## Workaround
Verify the site key, configured MCP path, and public example before escalating.

## Triage note

If the script is blocked or the site key is missing, treat this as configuration first. If the page and key are valid but the supported integration still fails, attach the minimal page and network evidence for engineering review.
