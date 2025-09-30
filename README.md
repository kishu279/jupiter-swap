# Solana Token Swapper

A TypeScript-based Solana token swapper that uses the Jupiter aggregator API to perform token swaps on the Solana blockchain.

## Features

- Swap tokens on Solana mainnet using Jupiter API
- Built with TypeScript and Bun runtime
- Configurable slippage and swap amounts
- Example implementation for USDC to SOL swaps

## How It Works

![Swap Transaction Steps](swap_transaction_steps.png)

The swapper follows these steps:

1. Connects to Solana mainnet
2. Gets a quote from Jupiter API for the token swap
3. Creates and signs the transaction
4. Submits the transaction to the blockchain

## Prerequisites

- [Bun](https://bun.com) runtime
- Solana wallet private key (base58 encoded)

## Setup

1. Install dependencies:

```bash
bun install
```

2. Set your private key as an environment variable:

```bash
export PRIVATE_KEY="your_base58_encoded_private_key_here"
```

## Usage

To run the swap example (swaps 1 USDC for SOL):

```bash
bun run index.ts
```

## Configuration

The swap parameters can be modified in `index.ts`:

- `usdcMint`: Input token mint address (currently USDC)
- `solMint`: Output token mint address (currently SOL)
- `amount`: Amount to swap in the smallest unit (1000000 = 1 USDC)

## Dependencies

- `@solana/web3.js`: Solana blockchain interaction
- `axios`: HTTP client for Jupiter API calls
- `bs58`: Base58 encoding/decoding for private keys

## API

The main swap function is exported from `swap.ts`:

```typescript
swap(inputMint: String, outputMint: String, amount: Number)
```

This project was created using `bun init` in bun v1.2.23.
