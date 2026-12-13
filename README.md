# My portfolio

Personal portfolio built with Next.js.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Hosting and deployment

### Hosting: Vercel

The site is hosted on [Vercel](https://vercel.com).

1. Push the repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Next.js automatically. Keep the default settings:
   - Build command: `npm run build`
   - Output: managed by Next.js
4. Add any environment variables under **Project → Settings → Environment Variables** (see `environment.d.ts` for the names used).
5. Deploy. Every push to `main` triggers a new production deployment, and other branches get preview URLs.

### Domain: Northwest Registered Agent

The custom domain is registered through [Northwest Registered Agent](https://www.northwestregisteredagent.com), which includes a free domain for the first year.

> Renewal: the domain is free for 1 year only. Renew it (or transfer it) before it expires to keep the site online.

To connect the domain to Vercel:

1. In Vercel, go to **Project → Settings → Domains** and add the domain (for example, `example.com`, plus `www.example.com`).
2. Vercel shows the DNS records it needs. Typically:
   - `A` record for the apex domain (`@`) pointing to `76.76.21.21`
   - `CNAME` record for `www` pointing to `cname.vercel-dns.com`

   Use the exact values Vercel displays for your project, since they can change.
3. In the Northwest Registered Agent account, open the domain's DNS settings and add those records. Alternatively, change the domain's nameservers to Vercel's (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) and manage DNS in Vercel.
4. Wait for DNS to propagate (a few minutes up to 48 hours). Vercel issues the HTTPS certificate automatically.

### Costs

| Item | Provider | Cost |
| --- | --- | --- |
| Hosting | Vercel (Hobby plan) | Free |
| Domain | Northwest Registered Agent | Free for year 1, then renewal pricing applies |
