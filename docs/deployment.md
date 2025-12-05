# Deployment & Publishing

## Environment

Copy `.env.example` to `.env` and set `SOLANA_RPC` if needed. The SDK will default to mainnet RPC.

## Building

Run the workspace build to compile all packages:

```powershell
pnpm install
pnpm -w build
```

## Publishing

This monorepo uses Changesets for releases. Tagging a release will kick off `publish.yml`.

1. Create a changeset: `pnpm changeset`.
2. Run `pnpm -w run release` to bump versions and build.
3. Create a github release or push tags to trigger the publish workflow.
