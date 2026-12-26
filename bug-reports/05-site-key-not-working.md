# Illustrative bug report: site key not working

**Status:** Draft for reproduction — not an official TensorPass report.

## Severity
P2 — site configuration does not produce the documented result.

## Environment
Deployed domain, AI Connect version, site-key creation route, browser, key location, and deployed well-known file or DNS response.

## Summary

The site has a `tpk_` key configured, but the visitor does not receive the expected key-enabled behaviour.

## Reproduction checklist

- Confirm the key is present in the client configuration and not a placeholder.
- Confirm the hostname matches the key's allowed domain.
- Confirm the page is served from the expected HTTPS host, or from an allowed local origin.
- Confirm `/.well-known/tensorpass-site.txt` or the DNS TXT record publishes the key.
- Allow for the documented discovery interval before judging the domain check.

## Expected / actual

Expected: the documented key-enabled features become available. Actual: this remains a draft until the key, origin, and domain evidence are captured.

## Steps to Reproduce
Create or copy the key, add it to the client, deploy, publish the documented key line, verify the file or TXT record, and reload the page.

## Expected
The client receives the public key and the domain check discovers the published key.

## Actual
The key is configured but expected behaviour is not visible in the illustrative scenario; evidence is still required.

## Workaround
Verify the deployed origin, key prefix, exact file path, response body, and discovery interval with secrets redacted.
