# Illustrative bug report: connect window closes too fast

**Status:** Draft for reproduction — not an official TensorPass report.

## Severity
P2 — visitor cannot finish first-time approval.

## Environment
Browser/version, operating system, AI Wallet/app version, page origin, popup permission state, and prior approval state.

## Summary

The approval window appears and closes before the visitor can complete the connection.

## Investigation sequence

1. Confirm whether the page is running on `localhost`, `127.0.0.1`, or the deployed domain.
2. Check if the browser blocked a popup or if an earlier site approval exists.
3. Repeat with a clean profile and the documented first-visit flow.
4. Record the page origin, wallet state, and any browser console message.

## Steps to Reproduce
Follow the investigation sequence in a clean browser profile, first with popups blocked and then with popups allowed.

## Expected
The approval window remains available long enough to approve the site.

## Actual
The window closes before approval in the illustrative scenario; reproduction is required.

## Workaround
Allow popups, retry from a clean profile, and compare with the public example.

## Escalation boundary

Do not infer a window-management defect until popup policy, origin, and prior approval have been ruled out. The final report should include a timestamped screen recording and exact reproduction steps.
