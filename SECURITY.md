# Security Policy

## Supported Versions

We release patches for security vulnerabilities in the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### 🔒 Private Disclosure

**Please do NOT create a public GitHub issue for security vulnerabilities.**

Instead, send an email to: **security@wolf-realestate.com**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### ⏱️ Response Timeline

- **24 hours**: Initial response acknowledging receipt
- **72 hours**: Initial assessment and triage
- **7 days**: Detailed response with timeline for fix
- **30 days**: Security patch released (if valid)

### 🏆 Recognition

We appreciate security researchers who responsibly disclose vulnerabilities:
- Public acknowledgment (with permission)
- Hall of fame on our website
- Bug bounty (for significant findings)

## Security Measures

### Backend Security
- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- SQL injection prevention
- Rate limiting (coming soon)
- HTTPS enforcement in production

### Frontend Security
- XSS prevention
- CSRF protection
- Secure cookie handling
- Content Security Policy
- Sanitized user inputs

### Infrastructure Security
- Docker security best practices
- Non-root container users
- Minimal attack surface
- Regular dependency updates
- Security scanning in CI/CD

### Database Security
- MongoDB authentication
- Network isolation
- Encrypted connections
- Regular backups
- Access logging

## Security Best Practices

### For Developers
- Keep dependencies updated
- Use environment variables for secrets
- Validate all inputs
- Follow OWASP guidelines
- Regular security audits

### For Deployment
- Use HTTPS in production
- Regular security updates
- Monitor for vulnerabilities
- Backup and recovery plans
- Access controls and logging

## Vulnerability Categories

We consider the following as security vulnerabilities:
- Authentication bypass
- Unauthorized data access
- SQL/NoSQL injection
- Cross-site scripting (XSS)
- Cross-site request forgery (CSRF)
- Remote code execution
- Privilege escalation
- Sensitive data exposure

## Contact

For any security-related questions:
- Email: security@wolf-realestate.com
- PGP Key: [Download Public Key](./security.asc)

Thank you for helping keep our platform secure! 🛡️