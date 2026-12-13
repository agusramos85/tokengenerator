# ERC-20 Token Generator

A standalone EVM/ERC-20 token generator with no spending cap.

## Included features

- Configurable name, symbol, initial supply, decimals and description
- Website, Twitter/X, Telegram, Discord and logo metadata
- Optional mintable behavior
- Optional burnable behavior
- Optional pausable transfers
- Optional blacklist management
- Optional maximum transaction amount
- Optional transfer fee with a designated recipient
- Optional whitelist restrictions
- Optional reflection rewards
- English and Spanish interface
- Network selector for Ethereum, Optimism, Polygon, Arbitrum, Base and testnets
- Fixed 0.01 native-currency deployment fee

All advanced feature choices and core token parameters are embedded at
deployment time. Pause, blacklist and whitelist management remain available
to the contract owner where applicable.

## Local development

```sh
npm run build
python3 -m http.server 4174 --directory dist
```

Open `http://localhost:4174`.

## Vercel

The project has its own `package.json` and `vercel.json`.

- Build command: `npm run build`
- Output directory: `dist`

Import this folder as a separate Vercel project.

## Contract

The Solidity source is in `contracts/AdvancedERC20.sol`. The browser artifact
is in `artifacts/AdvancedERC20.json`.
