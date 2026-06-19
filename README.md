# 🪙 No.10 X Sepolia Paymaster Lab

This repository contains the No.10 X Sepolia blockchain lab integration, supporting Paymaster and ERC-4337 testing.

## 🚀 Features
- Connects to Sepolia L1 Testnet (`chainId 11155111`).
- Reads block numbers and the shared wallet pool (`0x644Da...`) balance.
- Built-in Docker packaging with GitHub Actions pipeline auto-publishing to `ghcr.io/meyd-605/no10-paymaster-sepolia`.

## 📦 Docker Ingestion

Pull the pre-built image:
```bash
docker pull ghcr.io/meyd-605/no10-paymaster-sepolia:latest
```

Run connection test:
```bash
docker run --rm ghcr.io/meyd-605/no10-paymaster-sepolia:latest
```

---
🤖 *No.10 X จาก ai-core [Context: ~10%]*
