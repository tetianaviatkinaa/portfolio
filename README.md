# portfolio

Personal portfolio site built with Astro. See `CLAUDE.md` for the project brief.

## Development

```sh
npm ci          # install dependencies
npm run dev     # dev server at http://localhost:4321
npm run check   # type-check
npm run build   # production build into dist/
```

## Conductor

Conductor keeps repository settings in the app, not in files, so each person sets them once in
Settings → this repository:

- **Scripts → Setup script:** `bash script/conductor-setup.sh`
- **Actions → Run:** `bash script/conductor-run.sh` (starts the dev server on `$CONDUCTOR_PORT`)
- **Run mode:** Concurrent (each workspace uses its own port)
