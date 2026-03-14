# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| latest  | ✅        |

## Reporting a Vulnerability

If you discover a security vulnerability, **do not open a public GitHub issue**.

Please report it privately by emailing: **security@example.com** (à remplacer)

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (optional)

You will receive a response within **48 hours**. If the issue is confirmed, a patch will be released as soon as possible.

## Security Practices

- Secrets and tokens must **never** be committed to the repository
- All environment variables are validated at startup via Zod
- HTTP headers are hardened with `helmet`
- Rate limiting is enforced via `@nestjs/throttler`
- Bearer token authentication protects all non-health endpoints
- Dependencies are automatically monitored by Dependabot
