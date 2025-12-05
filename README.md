# sonner.codes SDK
![sonner banner](public/sonner-banner.jpg)
A modular TypeScript SDK for building Solana decentralized applications — designed for performance, composability, and Edge/SSR friendliness.

Overview
--------

sonner.codes SDK provides a small set of composable, well-typed building blocks for Solana dApp development. It is organized as a pnpm monorepo and aims to help teams build production-grade on-chain flows with minimal boilerplate.

This repository contains:

- Core utilities for RPC and connections
- A lightweight runtime for composing and executing transactions
- Opinionated modules for wallet, token, NFT, price feed and PDA storage helpers
- React hooks tailored for SSR and Edge environments
- Example DApps demonstrating common workflows
- CLI tooling to help bootstrap and inspect projects

Quick highlights
----------------

- ESM + TypeScript native packages
- Tree-shakable APIs designed for small bundles
- Built with `tsup`, tested with `vitest`, formatted with `biome`
- CI workflows and a Changesets-based publishing pipeline

Repository layout
-----------------

Top-level folders:

- `packages/` — contains all distributable packages (core, runtime, modules, react, cli)
- `examples/` — runnable example DApps (basic-dapp, token-transfer, nft-minter)
- `docs/` — extended documentation and guides
- `.github/workflows/` — CI and publishing workflows

Requirements
------------

- Node.js 18+ (LTS recommended)
- pnpm (https://pnpm.io)
- Optional: `tsx` to run TypeScript files directly

Getting started (local development)
----------------------------------

1. Install dependencies

```powershell
pnpm install
```

2. Build all packages

```powershell
pnpm -w build
```

3. Run an example (basic-dapp)

```powershell
pnpm -w exec tsx examples/basic-dapp/index.ts
```

Note: Examples are intentionally simple and some operations (e.g., sending transactions) require funded wallets or a local test validator.

Development workflow
--------------------

- Install: `pnpm install`
- Build a single package: `pnpm --filter @sonner/core build`
- Build all packages: `pnpm -w build`
- Run tests across workspace: `pnpm -w test`
- Watch a package: `pnpm --filter @sonner/runtime dev`

Package API Overview
--------------------

Core (`@sonner/core`)

Small utilities to interact with Solana RPC and manage connections.

```ts
import { RpcClient } from '@sonner/core';

const client = new RpcClient();
const lamports = await client.getBalance('YourPubkeyBase58');
```

Runtime (`@sonner/runtime`)

Build and bundle instructions into transactions with a pipeline for transforms and validation.

```ts
import { TransactionBuilder } from '@sonner/runtime';
import { SystemProgram } from '@solana/web3.js';

const builder = new TransactionBuilder();
builder.add(SystemProgram.transfer({ fromPubkey, toPubkey, lamports: 1 }));
const tx = builder.build();
```

Modules (`@sonner/modules`)

Opinionated helpers for everyday dApp tasks. Example:

```ts
import { getBalance as tokenBalance } from '@sonner/modules';

const accountsCount = await tokenBalance(mintAddress, ownerAddress);
```

React (`@sonner/react`)

Hooks optimized for SSR and Edge runtime environments:

```tsx
import { useBalance } from '@sonner/react';

function AccountBalance({ pubkey }) {
  const { balance } = useBalance(pubkey);
  return <div>{balance ?? 'loading...'}</div>;
}
```

CLI (`@sonner/cli`)

Provides `sonner` binary for utility tasks:

```powershell
sonner init
sonner keygen
sonner build
sonner deploy --cluster https://api.devnet.solana.com
sonner simulate
```

Examples
--------

- `examples/basic-dapp` — basic connection and transaction build example.
- `examples/token-transfer` — demonstrates token account inspection.
- `examples/nft-minter` — shows a simplified mint flow and metadata logging (production requires metadata hosting and program-specific instructions).

Testing
-------

Run tests across the workspace:

```powershell
pnpm -w test
```

Tests are written with `vitest` and live inside `packages/*/test`.

CI and Publishing
-----------------

- `ci.yml` — lint, type-check, and build on pushes/PRs to `main`.
- `test.yml` — run unit tests and produce coverage.
- `publish.yml` — triggered on tag push (e.g., `v1.2.3`) and publishes packages using Changesets. Add `NPM_TOKEN` to your GitHub repository secrets to enable publishing.

Versioning and release process
-----------------------------

We use `changesets` for managing changelogs and package versions. Typical release steps:

1. Run `pnpm changeset` to generate a changeset for changed packages.
2. Merge the PR with the changeset.
3. Tag a release or let release automation publish packages.

Production considerations
-----------------------

- The provided modules include placeholders for complex on-chain flows (SPL transfers, NFT mint). For production you must implement program-specific instruction builders and host metadata JSON on IPFS/Arweave before minting.
- Never commit private keys. Use environment variables and secure key management for signing.
- Connection pooling and caching are provided via `getConnection`, but for high-throughput production systems, measure and tune RPC usage.

Contributing
------------

Contributions are welcome — please follow this workflow:

1. Fork the repository and create a feature branch.
2. Add tests for new features or bug fixes.
3. Open a PR and include a changeset if package versions need bumping.

Contact & support
-----------------

File issues or feature requests in this repository. For major design discussions, open an issue first so maintainers can provide guidance.

License
-------

MIT
