# Security policy

## Reporting a vulnerability

Please report vulnerabilities privately through GitHub: go to the **Security** tab of this repository and choose **Report a vulnerability**. Do not open a public issue.

Do not include real personal or child data in your report.

## Scope

Besides the usual classes of vulnerability, please report anything that could cause user data to leave the user's computer unexpectedly, for example:

- Raw entries or notes being sent to the AI provider, instead of daily summaries only
- Requests to the AI provider that don't appear in the audit log
- The server being reachable from anywhere other than `localhost`
- API keys exposed to the browser or written to logs

## Supported versions

Only the latest version on `main` is supported.
