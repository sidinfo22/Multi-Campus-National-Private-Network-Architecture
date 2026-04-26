# Summit Care Multi-Campus Private Network Infrastructure

This is a fictional/mock portfolio blueprint for Summit Care Medical Clinic. It does not represent a real company, real patient environment, real tenant, or real production network.

The project presents an end-to-end multi-campus private network design covering:

- Local campus LAN design, VLANs, DHCP, DNS, switching, wireless, and management networks
- Cisco Meraki MX campus spoke configuration
- Regional Meraki VPN hub design and hub equipment planning
- Meraki Dashboard GUI workflow
- Azure VNet, subnets, static IPs, VMs, NSGs, route tables, and VPN Gateway
- Meraki Auto VPN, hub-to-Azure IPsec, private routing, and OSPF/static route design notes
- SCGLOBAL master-leaf campus trusts, Microsoft Entra SSO, MFA, and cross-campus sign-in
- Validation tests, operations runbooks, risks, benefits, and budget planning

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://127.0.0.1:3000/
```

## Build

```bash
npm run build
```

The static website is generated into `dist/`.

## GitHub Pages

This repo includes `.github/workflows/static.yml`. After you push to the `main` branch, GitHub Actions will:

1. Install dependencies with `npm ci`
2. Build the Vite site
3. Publish `dist/` to GitHub Pages

In the GitHub repository settings, set Pages to use **GitHub Actions** as the source.

The app uses hash routing and relative assets so it can load correctly from a GitHub Pages repository URL instead of showing a blank page.

Suggested first push:

```bash
git init
git add .
git commit -m "Add Summit Care multi-campus private network project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Do not commit `node_modules`; it is ignored by `.gitignore`.

Note: the public website is static on GitHub Pages. The contact/admin API server is available for local development, but GitHub Pages will only host the built report website and static report files.

## Master Report

The black-and-white master report is included at:

- `multi-campus-national-private-network-master-report.pdf`
- `multi-campus-national-private-network-master-report.html`
- `public/docs/multi-campus-national-private-network-master-report.pdf`
- `public/docs/multi-campus-national-private-network-master-report.html`

The `public/docs` copies are included in the production build so they can be served from GitHub Pages.
