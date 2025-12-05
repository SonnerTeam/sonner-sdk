# SDK API Reference

This document provides an overview of the main APIs exposed by the SDK.

## Core

- `RpcClient` — wrapper around `Connection` for common RPC operations (`getBalance`, `getAccountInfo`).
- `getConnection(url?)` — cached connection manager for efficient reuse.
- `WalletAdapter` — runtime-agnostic interface to implement wallet connectivity.
- `Signer` — interface for signer adaptors.
- `logger` — lightweight logging utility.

## Runtime

- `TransactionBuilder` — add instructions and build `Transaction` objects.
- `InstructionPipeline` — transform and validate instructions before bundling.
- `BundledExecutor` — sign and send transactions in a bundled manner.
- `parallelRunner(items, worker, concurrency)` — utility for running tasks concurrently.

## Modules

Each module in `@sonner/modules` offers focused helpers for common dApp flows:

- `wallet` — connect, sign and send operations.
- `token` — token balance, transfer helpers.
- `nft` — minting and metadata helpers.
- `priceFeed` — read Pyth and Switchboard sample helpers.
- `storage` — PDA helpers for basic on-chain storage operations.
