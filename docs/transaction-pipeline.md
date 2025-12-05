# Transaction Pipeline

The transaction pipeline in `@sonner/runtime` provides a simple but performant model for building and executing transactions.

## Lifecycle

1. Build instruction objects using your program SDK.
2. Use `InstructionPipeline` to apply transforms (e.g. reorder, sign metadata, attach PDAs).
3. Add the final instructions to `TransactionBuilder`.
4. Use `BundledExecutor` to sign and send (or simulate) transactions.

## Bundling

Bundles minimize RPC round-trips and can group many instructions per payer.

## Signing

Support pluggable `Signer` interface; integrations include wallets or hardware signers.

## Execution Model

The SDK provides both serial and parallel execution via `parallelRunner`. Use concurrency to batch independent transactions.
