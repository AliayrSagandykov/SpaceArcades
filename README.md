# Кубсат-аркада

Static site (no build step). Everything that is deployed lives in `public/`.

- `public/index.html`, `public/js/`: the hub and code shared by the games
- `public/games/`: arcade games. `s1`, `s2`, `s3` are the voiced sessions; the hub no longer links to them, but they still open by address
- `public/sim/`: 3D assembly simulator
- `public/assets/`: fonts and voice clips, named by content hash and cached forever. Changed content needs a new file name.

Run locally: `python3 -m http.server 8000 -d public`

Deploy: import the repository in Vercel; `vercel.json` holds all the settings.
`Кубсат-аркада.html` is the original single-file version and is not deployed.
