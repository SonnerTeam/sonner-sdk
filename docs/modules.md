# Modules Overview

This document explains the modules shipped in `@sonner/modules`.

## Wallet

- `connect(adapter)` — connects a `WalletAdapter`.
- `signAndSend(adapter, data)` — signs provided data with the adapter.

## Token

- `getBalance(mint, owner, url?)` — fetch token accounts by owner for a mint.
- `transfer(connectionUrl, from, to, amount)` — placeholder helper for transfers.

## NFT

- `mintNft(connectionUrl, payer, metadata)` — placeholder mint flow returning a signature.
- `readMetadata(mint, url?)` — read stored metadata for a mint.

## Price Feed

Helpers for reading Pyth and Switchboard data. These are examples; decoding on-chain accounts is required for production.

## Storage

PDA helpers for deriving addresses and storing minimal data; production code should use `PublicKey.findProgramAddress` and proper instruction building.
