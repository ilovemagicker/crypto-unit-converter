# 加密貨幣單位換算（Crypto Unit Converter）

在瀏覽器中換算同一條鏈內的加密貨幣單位。使用 `BigInt` 做整數運算，不會出現浮點數誤差。

## 功能

| 區塊鏈 | 單位 |
| --- | --- |
| Bitcoin | BTC、satoshi（聰） |
| Ethereum | ETH、gwei、wei |
| Solana | SOL、lamports |

- 1 BTC = 100,000,000 satoshi
- 1 ETH = 1,000,000,000 gwei = 1,000,000,000,000,000,000 wei
- 1 SOL = 1,000,000,000 lamports

## 使用方法

1. 直接用瀏覽器打開 `index.html`，或開啟線上版本 https://ilovemagicker.github.io/crypto-unit-converter/。
2. 選擇區塊鏈和輸入單位，輸入數量。
3. 同一條鏈的所有單位會即時列出，每個結果都可以一鍵複製。

可以輸入千位逗號、以小數點開頭的數字（例如 `.5`）和科學記號（例如 `1e18`）。

本機測試：

```bash
node test.js
```

## 限制

- 只換算同一條鏈內的單位，不做法幣或不同幣種之間的價格換算，也不取得任何即時價格。
- 不接受負數。
- 如果小數位數小於該單位的最小精度（例如 satoshi 輸入 `1.5`），會提示錯誤，不會自動四捨五入。

## 檔案

- `index.html`：頁面
- `converter.js`：換算邏輯
- `test.js`：Node 測試
