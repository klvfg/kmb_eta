# 九巴到站預報 KMB ETA (PWA)

一個專為香港手機用戶設計的**九巴及龍運巴士實時到站時間預報 PWA 應用程式**。

## 主要功能
- **最多 6 組常用路線及巴士站**：一鍵切換常搭巴士路線與上車站點，資料永久儲存於本機。
- **未來 3 班車實時倒數**：特大字體顯示下一班車剩餘分鐘及預計到站時間 (`HH:MM`)，同時列出第 2 及第 3 班車時間，每 30 秒自動更新。
- **頭班車 / 尾班車時間表**：每組路線均顯示頭尾班車時間，並支援一鍵微調儲存。
- **PWA 離線快取與主畫面安裝**：支援安裝至 iOS / Android 手機主畫面，並兼容 GitHub Pages 子路徑部署。

## GitHub Pages 部署步驟
1. 建立一個新的 GitHub Repository（例如 `kmb-eta-pwa`）。
2. 解壓縮 `kmb-eta-pwa.zip`，將所有檔案（`index.html`、`manifest.webmanifest`、`sw.js`、`icons/`、`.nojekyll`）上傳至 Repository 根目錄。
3. 前往 **Settings → Pages**，在 **Build and deployment** 選擇 `Deploy from a branch`，分支選 `main` / `/ (root)` 並按 **Save**。
4. 等待約 1 分鐘後，用手機 Safari 或 Chrome 開啟 `https://<你的用戶名>.github.io/kmb-eta-pwa/`，點選「**加入主畫面 / 安裝應用程式**」即可作為原生 App 使用。