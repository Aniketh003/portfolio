---
name: deploy-portfolio
description: >-
  Run pre-flight verification checks, commit and push changes to GitHub
  (Aniketh003/portfolio), and monitor/verify the live Vercel production
  deployment. Use whenever the user asks to push, publish, ship, or deploy.
---

# Deploy Portfolio to GitHub & Vercel

## Repository & Hosting Reference
- **GitHub Remote**: `origin` → `https://github.com/Aniketh003/portfolio` (`main` branch)
- **Vercel Team**: `team_eZRO6APRsP3VMEgHJHEBP7yJ`
- **Vercel Project**: `portfolio` (`prj_h8BPu8l3AtKtCwao9FmEO6F51Xep`)
- **Production URL**: `https://portfolio-jet-nine-z6hqud6nsq.vercel.app`

> Note: Pushing to `main` automatically triggers a Vercel production build.

## Steps

### 1. Run Pre-Flight Checks
```bash
npx tsc --noEmit && npm run lint && npm run build
```
Stop and fix any TypeScript, ESLint, or Next.js build errors before committing.

### 2. Review Changes, Commit & Push to `main`
```bash
git status --short
git add -A
git commit -m "<conventional-commit-message>"
git push origin main
```
Ensure no `.env*`, `.next/`, or temporary files are staged.

### 3. Monitor & Verify Vercel Deployment
1. Call the `vercel-plugin_vercel` MCP tool `open_deployments` (or `list_deployments`) with:
   - `projectId`: `"prj_h8BPu8l3AtKtCwao9FmEO6F51Xep"`
   - `teamId`: `"team_eZRO6APRsP3VMEgHJHEBP7yJ"`
2. Confirm the latest deployment matches the pushed commit SHA and reaches `READY` (`target: "production"`).
3. If a build fails, inspect logs with `list_deployment_events` (`builds: 1`).
4. Verify key production routes return `HTTP 200`:
   ```bash
   for route in "/" "/projects" "/about" "/resume.pdf"; do
     echo "$route -> $(curl -s -o /dev/null -w '%{http_code}' https://portfolio-jet-nine-z6hqud6nsq.vercel.app$route)"
   done
   ```
