# Virendra Kshirsagar | Portfolio
React and Vite. Node 22.12+ or 24 recommended. Run npm ci, npm test, then npm run dev. Build with npm run build. Serve dist over HTTP with npm run preview.

- src/App.jsx contains the site and the eight-film browser adaptation of AURA Discover. It uses a local sample catalogue and never queries a streaming service.
- src/data.js contains the editable profile, internships, skills, film sample and courses.
- src/kmeans.js and src/Lab.jsx implement three-dimensional Lloyd iterations on seeded synthetic points. The centres start at selected observations. Empty clusters keep their previous centres.
- src/index.css controls layout, colours and the desk hotspots. The desk is generated artwork. AURA uses the project’s own splash artwork.
- public/Virendra_Kshirsagar_Resume.pdf is the public download. To revise, edit scripts/generate_resume.py and pass the original October data science PDF as the first argument and the portfolio URL as the second. Requires Python, PyMuPDF, fontTools and ReportLab. Contact uses the visitor’s email client. No submissions are stored.
- The site uses relative URLs and can be hosted at a subpath. For Cloudflare Pages connect the GitHub repository, set npm run build and dist, and use main as production branch.

## Browser demos
Discover uses eight local AI-illustrated sample posters. AutoML trains four configurations on synthetic data and compares validation errors in the browser. Neither demo requires credentials or a backend. The desk uses separate daytime and nighttime artwork with reduced-motion support.

## Publish to GitHub Pages
Extract the ZIP, open a terminal in this folder and run `bash publish.sh`.
The script installs Git/GitHub CLI if needed, opens GitHub sign-in, checks that your
account is virendra04032004, creates a PUBLIC repository named virendra04032004.github.io,
pushes the portfolio source and enables the included GitHub Actions workflow.
The website and its résumé contain the contact details approved for publication.
No personal GitHub credentials are included in this ZIP.

Check https://github.com/virendra04032004/virendra04032004.github.io/actions for the workflow.
If Pages is not enabled, open the repository's Settings > Pages and set Source to GitHub Actions.
Rerun the workflow from Actions if needed. The address after successful deployment is
https://virendra04032004.github.io/. No custom domain or payment is required.
If the script reports an existing repository, stop and review it before replacing files.

### Future edits
From the repository folder, run npm ci, npm test and npm run build to test locally.
Commit intended changes and push to main. The workflow tests and publishes the changes.
The bundled PDF links to the GitHub Pages URL.
