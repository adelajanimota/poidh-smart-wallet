# Proof (honest)
- Static app builds/loads locally, draft CID parsing + IPFS fetch, wallet detection (EOA / 7702 prefix 0xef0100 / contract), ABI encoding for createSoloBounty/createOpenBounty/acceptClaim/submitClaimForVote/voteClaim against unmodified Base PoidhV3.
- Local test: `node test.mjs` — ABI encode/decode + draft parse + operator generation checks pass (output in repo history / claim).
- NOT done: no mainnet spend/signing by author (needs Adelaja wallet approval + gas). End-to-end lifecycle therefore unproven on mainnet; fork test requires Base RPC + funded fork account.
- Known limit: operator sleeve is an intermediary account, disclosed in README; direct contract-wallet calls revert by design.
