# GitHub import

Owner: MinhNNHE176776
Repository: Warriors
Visibility: public (existing repository supplied by the user; no visibility change made)

This checkout preserves all four development commits from the original game, ending at `6a670ba2d1e022d29333e95d710c95efab8cda9a`, plus GitHub development/import commits.

Included: game runtime/artwork, original environment PNGs, rigs, character stages, camp/map features, Game Studios/Skill Router source and provenance, design docs, QA evidence, tests and history.

The GitHub bootstrap adds package.json/lockfile, a small static development server, syntax/test commands, GitHub Actions CI, relative skill routing and development/third-party notes. Original Sites source and remotes remain untouched in the separate Cloud checkout. The retained Site manifest is a project identity, not an access credential or GitHub auto-deploy configuration.

Local checks: `npm run check`, `npm test`, changed export tool parse checks and `git diff --check` passed. A bounded credential-pattern scan checked current source and 733 historical text blobs without findings. This is not a comprehensive security guarantee or a browser playtest.

Destination confirmed: https://github.com/MinhNNHE176776/Warriors . The repository was empty before import. The authenticated account has push permission.
