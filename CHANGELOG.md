# Changelog

## Unreleased

- Corrected masking of escaped characters in plain-text quoted credential assignments; unfinished quoted values are masked to the end of the line.
- Added synthetic regression cases for escaped quotes, backslashes and unfinished values.

## 0.2.0

- Extended the opt-in credential-assignment patterns to mask quoted JSON string values for recognized keys and plain Authorization: Bearer headers. JSON-string replacements retain the surrounding quotes. This is still limited pattern masking, not complete secret scanning; manually review every output.
- Added focused regression tests and continuous integration.

## 0.1.0

- Initial release.
