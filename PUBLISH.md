# Publishing this export (maintainer note, safe to delete)

The repository content is ready. To publish it as `cary5372/ai-partner-alliance`:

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
