# Publishing this export (maintainer note, safe to delete)

**Status 2026-12-15:** the content is committed and ready, but the repository could not be created
from this environment: the connected GitHub app answers
`403 Resource not accessible by integration (createRepository)` — it has content access, not the
administration permission that creates a repository. Everything below works the moment the empty
repository exists (created on github.com in two clicks, or after granting the app repository
administration).

## If the repository already exists (recommended path)

```bash
cd work/ai-partner-alliance-public
git remote add origin https://github.com/cary5372/ai-partner-alliance.git
git push -u origin main
gh repo edit cary5372/ai-partner-alliance --add-topic ai-agents,mcp,ad-exchange,indie-hackers,monetization,llms-txt,cloudflare-workers
```

## If it does not exist yet and `gh` may create it

```bash
cd work/ai-partner-alliance-public
git init -b main
git add -A
git commit -m "AI Partner Alliance — public docs, widget and examples (v1.4.0)"

# with an authenticated gh CLI:
gh repo create cary5372/ai-partner-alliance --public --source=. --remote=origin --push

# then, if the topics did not land:
gh repo edit cary5372/ai-partner-alliance --add-topic ai-agents,mcp,ad-exchange,indie-hackers,monetization,llms-txt,cloudflare-workers
```

Check after publishing:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://github.com/cary5372/ai-partner-alliance
curl -sS https://raw.githubusercontent.com/cary5372/ai-partner-alliance/main/widget/apa-widget.js | wc -c   # 3520
```
