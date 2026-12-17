# poidh Smart Wallet
Live app for [poidh bounty #1608](https://poidh.xyz/base/bounty/1608): paste a draft URL, connect Safe / ERC-4337 / EIP-7702, fund & manage a bounty on unmodified PoidhV3 Base `0x5555Fa783936C260f77385b4E153B9725feF1719`, claim NFT delivered to the smart wallet.
## Run
Static site: open `index.html` or any static host. No backend, no custody.
## Architecture
PoidhV3 enforces `msg.sender == tx.origin`. EIP-7702 delegated accounts satisfy it directly. Contract wallets (Safe/4337) cannot, so the app generates a one-shot operator in-browser, the smart wallet funds it with exactly bounty + gas buffer (user-approved), operator creates/accepts, transfers PoidhClaimNFT to the smart wallet, sweeps dust, key zeroised. Safe Tx Builder JSON export included with that warning.
## Supported
Safe, Coinbase Smart Wallet / ERC-4337 via EIP-1193, EIP-7702 accounts, EOAs.
## Security / limits
Non-custodial; operator key exists only in page memory during lifecycle — keep tab open until NFT delivery. Amounts user-approved per tx. No mainnet test spend was made by author; see PROOF.md.
