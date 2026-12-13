# Claude Certification Prep

A single-page, 3D-styled guide to how I prepared for three Claude certifications, all completed in December 2026:

- **CCAO-F** – Claude Certified Associate, Foundations
- **CCDV-F** – Claude Certified Developer, Foundations
- **CCAR-F** – Claude Certified Architect, Foundations

**Live site:** https://YOUR-USERNAME.github.io/claude-certification-prep/

## What's inside

- Interactive domain map for each exam, with blueprint weights where the guide publishes them
- A four-week study plan and five rules for close scenario questions
- Architect field notes (stop reasons, tool_choice, MCP, CLAUDE.md levels, plan mode, CI, context hygiene)
- 18 original practice questions with explanations
- Links to the official prep courses and free Claude Academy courses

## Tech

Plain HTML, CSS and JavaScript. No build step and no framework. The hero uses [Three.js](https://threejs.org/) (r128, loaded from cdnjs). It falls back to a static background if WebGL is unavailable or reduced motion is on.

## Run locally

```bash
git clone https://github.com/YOUR-USERNAME/claude-certification-prep.git
cd claude-certification-prep
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on GitHub Pages

1. Push the files to the root of the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site appears at the live URL above in a minute or two.

## Disclaimer

Independent study notes by Nitesh Rawal. Not affiliated with or endorsed by Anthropic. This repo contains no real exam content. Always check the official exam guides for current objectives, weights and policies.

## Author

**Nitesh Rawal** – Java backend engineer, Hyderabad, India.
