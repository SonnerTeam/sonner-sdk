# Getting Started with sonner.codes SDK

Install the monorepo and get a minimal example running.

## Install

Prerequisites: Node 18+, pnpm

```powershell
cd sonner.codes-sdk
pnpm install
pnpm -w build
```

## Quick Start

Use the basic example to connect to RPC and fetch a balance:

```powershell
pnpm -w exec tsx examples/basic-dapp/index.ts
```

## Minimal Example

1. Create a wallet adapter implementing the `WalletAdapter` interface from `@sonner/core`.
2. Use `RpcClient` to query chain data and `TransactionBuilder` from `@sonner/runtime` to build transactions.

This guide contains links to API docs in `sdk-api.md`.
