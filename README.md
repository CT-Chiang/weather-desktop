# Weather Desktop 桌面氣象小工具

基於 Electron 與 React 打造的輕量化、玻璃擬態氣象元件，隨時掌握桌面的即時氣候。

![WeatherWidget](https://img.shields.io/badge/Status-Complete-green)
![Framework](https://img.shields.io/badge/Electron-41.0.3-blue)
![Frontend](https://img.shields.io/badge/React-19.0.0-cyan)

## ✨ 特色 (Features)

*   **玻璃擬態 UI**: 精美的半透明毛玻璃效果，完美融入各式桌布。
*   **即時數據**: 整合 Open-Meteo 免費氣象 API，提供氣溫與天氣狀態。
*   **桌面整合**: 無邊框、背景透明、始終置頂且支援自由拖動位置。
*   **自動更新**: 每 30 分鐘自動同步最新天氣資訊。
*   **免 API Key**: 開箱即用，不需繁瑣的 API 申請流程。

## 🚀 快速開始 (Quick Start)

### 開發模式 (Development)

1.  安裝依賴項：
    ```bash
    npm install
    ```
2.  啟動 Vite 開發伺服器：
    ```bash
    npm run dev
    ```
3.  在另一個終端機啟動 Electron 程式：
    ```bash
    npm start
    ```

### 自訂城市 (Configuration)

在根目錄建立或修改 `.env` 檔案：
```env
VITE_DEFAULT_CITY=Taipei
```

## 📦 打包發布 (Packaging)

若要封裝成 EXE 執行檔（Portable 免安裝版本）：
```bash
npm run package
```
打包完成後，EXE 檔案將生成於 `release/` 目錄下。

## 🛠️ 技術細節

詳細架構設計請參考：[技術架構說明](./doc/technical_architecture.md)

## 📄 授權協議 (License)

本專案採用 ISC 授權協議。
