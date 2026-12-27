#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ -e .git ]]; then echo 'Existing local repository detected. See README.md for updates.'; exit 1; fi
if ! command -v gh >/dev/null || ! command -v git >/dev/null; then
  echo 'Git and GitHub CLI are needed. Installing from the Linux Mint package manager.'
  sudo apt-get install -y git gh
fi
export GH_HOST=github.com
if ! gh auth status --hostname github.com >/dev/null 2>&1; then
  gh auth login --hostname github.com --web --git-protocol https --scopes workflow
elif ! gh api -i user | grep -i '^x-oauth-scopes:' | grep -w workflow >/dev/null; then
  gh auth refresh --hostname github.com --scopes workflow
fi
account=$(gh api user --jq '.login')
[[ "$account" == virendra04032004 ]] || { echo "Signed in as $account. Switch to virendra04032004 and retry."; exit 1; }
repo="$account/$account.github.io"
if gh api "repos/$repo" >/dev/null 2>&1; then
 echo "The repository $repo exists. Nothing was changed. Open the existing repository first and preserve its contents."
 exit 1
fi
echo "Creating a new PUBLIC portfolio repository at https://github.com/$repo"
gh repo create "$repo" --public --description 'Virendra Kshirsagar | AI and machine learning portfolio'
git init -b main
git config user.name 'Virendra Kshirsagar'
git config user.email "$account@users.noreply.github.com"
git remote add origin "https://github.com/$repo.git"
git config credential.https://github.com.helper '!gh auth git-credential'
git add .gitignore src tests scripts public package.json package-lock.json index.html vite.config.js README.md publish.sh
git commit -m 'Publish engineering portfolio and interactive demonstrations'
git push -u origin main
if ! gh api -X POST "repos/$repo/pages" -f build_type=workflow >/dev/null 2>&1 &&
   ! gh api -X PUT "repos/$repo/pages" -f build_type=workflow >/dev/null 2>&1; then
  echo "Enable GitHub Actions as the Pages source at https://github.com/$repo/settings/pages"
  echo "Then rerun the workflow from the Actions tab if needed."
fi
git add .github/workflows/pages.yml
git commit -m 'Test and deploy to GitHub Pages on pushes to main'
git push origin main
echo "Deployment requested. View progress at https://github.com/$repo/actions"
echo "Once the workflow passes, visit https://$account.github.io/"
