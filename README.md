# Local Text Redaction Lab

A browser-only text masking aid for privacy-conscious AI workflows. It flags and masks broad email, phone-like, IPv4 and credential-assignment patterns; optionally mask a custom exact substring. It never displays raw matches in the count report.

## Quick start
Open `index.html` locally and choose the categories. Paste a synthetic or authorized text sample; inspect the masked output and counts, then save the masked text. Text is not uploaded or stored by the app. Do not paste secrets into untrusted websites; extensions or other system software can still access displayed text.

When credential masking is selected, recognized plain-text assignments such as `password="example \"quoted\" value"` mask the entire quoted value, including escaped characters. If a quoted assignment is unfinished, masking conservatively continues to the end of that line. Use synthetic values to test the behavior.

## Limitations
Regex masking is not full anonymization, data loss prevention or secret scanning. False positives and misses are expected. Sensitive contextual clues and many identifier types remain outside scope. Sequential replacements can interact with a custom term matching a placeholder; review the final output. Real exposed credentials must be revoked or rotated through the issuing service.

## Version 0.2.0

Extended the opt-in credential-assignment patterns to mask quoted JSON string values for recognized keys and plain Authorization: Bearer headers. JSON-string replacements retain the surrounding quotes. This is still limited pattern masking, not complete secret scanning; manually review every output.


## Tests
Run `node test.js` using Node.js 18 or newer. This checks the underlying logic, not the complete browser interface.

Browser and device-specific checks remain manual.

## Contributing
Open an issue with an expected result and a synthetic reproducible example. Contributions should include regression tests; never include private data or credentials.

## License
MIT — see LICENSE.
