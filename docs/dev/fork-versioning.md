# Fork versioning

This fork tracks its own changes with a four-segment version that stays separate from upstream releases.

## Version format

- A fork version uses four dot-separated integers: `<major>.<minor>.<patch>.<fork>`.
- The first three integers match the upstream version, for example `2.1.0`.
- The fourth integer starts at `1` for the first fork change on that upstream version. It increases
  by `1` for each later fork release, for example `2.1.0.1`, then `2.1.0.2`.
- The fork version is the only line of the `FORK_VERSION` file in the repository root.
- `package.json`, `.release-please-manifest.json` and `charts/itsaplan/Chart.yaml` keep the
  three-segment upstream version. The in-app update check, the changelog match, release tooling and
  upstream merges read that version.

## Upstream pull request boundary

- `FORK_VERSION`, `.github/workflows/fork-publish-images.yml` and this document belong to the fork
  repository only.
- A branch opened as a pull request against the upstream repository contains none of them.
- Upstreamable feature work lives on its own branch from `main`, without fork version edits.

## Bump the fork version

1. Create a branch from the fork's `main`, for example `chore/fork-version-2.1.0.2`.
2. Increase the fourth integer in `FORK_VERSION`.
3. Open a pull request against the fork's `main` and merge it there.

## Fork container images

The workflow `.github/workflows/fork-publish-images.yml` builds the `api`, `worker`, `bot` and `web`
images for `amd64` and `arm64`. It pushes them to `ghcr.io/<owner>/<repo>-<service>`, with the
owner and repository in lowercase, tagged `<fork-version>` and `latest`.

- The workflow runs on a push to `main` that changes `FORK_VERSION`, on a push of a tag
  `v<major>.<minor>.<patch>.<fork>`, and on manual dispatch.
- The workflow reads the version from `FORK_VERSION`, from the tag, or from the manual input.
- A version that does not have four segments fails the workflow.
- A version whose first three segments differ from the `package.json` version fails the workflow.
- The workflow does not run in `croffasia/itsaplan` and fails for any repository under `croffasia/`.
- The `GITHUB_TOKEN` of the fork pushes the images. The fork needs no other secret.

## Sync an upstream release

1. Merge or rebase the upstream `main` into the fork's `main`.
2. Set `FORK_VERSION` to `<upstream>.1`, where `<upstream>` is the new `package.json` version.
   Merging upstream without this step makes the image workflow fail on the next `FORK_VERSION`
   change.
