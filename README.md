# Nova Blaster Website

Legacy host for the released Nova Blaster 1.0 listing. Public pages redirect to the Nova Shooter site at `https://novashooter-website.vercel.app`. `/api/support` stays on this project so existing mail secrets keep working.

```bash
npm test
```

## Support form

- Mail is sent with **Gmail SMTP** (Google App Password on Vercel).
- The inbox address is only in env vars (`SUPPORT_INBOX`), never on the site.
- **Human check:** random signed challenge (addition, subtraction, number sequence, or type-a-word), no third-party captcha.
- **Honeypot**, minimum time before submit, **2,000-character** message cap with live counter, link limit, disposable-email blocklist, and per-IP rate limit (best-effort on serverless).

### Vercel environment variables (Production)

| Variable | Purpose |
|----------|---------|
| `SUPPORT_INBOX` | Your Gmail inbox |
| `SMTP_USER` | Same Gmail address |
| `SMTP_PASS` | Google App Password |
| `SMTP_HOST` | Optional (`smtp.gmail.com`) |
| `SMTP_PORT` | Optional (`465`) |
| `SUPPORT_FORM_SECRET` | Optional; captcha signing (uses `SMTP_PASS` if omitted) |

Redeploy after changing env vars.

## Local development

```bash
cp .env.example .env.local
npm install
npm run dev
```

## App Store Connect

- **Privacy:** `https://novablaster-website.vercel.app/privacy`
- **Support:** `https://novablaster-website.vercel.app/support`
