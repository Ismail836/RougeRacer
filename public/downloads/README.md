# How to Publish Your Rogue Racers PC Build (.zip)

You have two easy ways to provide your free `.zip` download on GitHub Pages:

## Option A: File under 100 MB (Direct Repo Hosting)
1. Place your zipped Windows build inside `public/downloads/`:
   `public/downloads/RogueRacers_Win64_v1.0.zip`
2. Open `public/release-config.json` and update:
   - `"available": true`
   - `"fileSize": "85 MB"` (your actual zip size)
   - `"downloadUrl": "./downloads/RogueRacers_Win64_v1.0.zip"`
3. Commit and push to GitHub.

## Option B: File over 100 MB (Recommended — GitHub Releases, Free up to 2 GB)
GitHub blocks single files over 100 MB inside a normal git commit. Use **GitHub Releases** instead:
1. On your GitHub repository page, go to **Releases → Draft a new release**.
2. Create a tag (e.g., `v1.0.0`) and drag-and-drop `RogueRacers_Win64_v1.0.zip` into the release binaries box.
3. Publish the release, right-click the `.zip` asset link, and copy its URL (e.g., `https://github.com/<username>/<repo>/releases/download/v1.0.0/RogueRacers_Win64_v1.0.zip`).
4. Paste that URL into `public/release-config.json` as `"downloadUrl"`, set `"available": true`, and update `"fileSize"`.
5. Commit and push `public/release-config.json`!
