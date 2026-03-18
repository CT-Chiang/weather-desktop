# 技術架構說明 (Technical Architecture)

本專案是一個基於 Electron 與 React 打造的輕量化桌面氣象小工具。

## 1. 技術棧 (Tech Stack)

*   **前端框架**: React 19 (TypeScript)
*   **建構工具**: Vite 8
*   **桌面環境**: Electron 41
*   **氣象數據**: Open-Meteo API (免 API Key 方案)
*   **圖示庫**: Lucide-React
*   **樣式**: 原生 CSS-in-JS (玻璃擬態設計)

## 2. 系統架構 (System Architecture)

專案採用「前端應用 + Electron 外殼」的經典架構：

*   **Electron 主進程 (`main.js`)**: 
    *   負責建立視窗、管理視窗生命週期。
    *   設定視窗為無邊框 (`frame: false`)、透明背景 (`transparent: true`) 且始終置頂 (`alwaysOnTop: true`)。
    *   處理生產環境與開發環境的載入路徑切換。
*   **渲染進程 (`src/`)**: 
    *   負責天氣邏輯處理與 UI 展示。
    *   使用 `WeatherWidget.tsx` 作為核心元件。

## 3. 資料流設計 (Data Flow)

氣象資料的取得分為兩個步驟，確保使用者只需輸入「城市名稱」即可運作：

1.  **地理編碼 (Geocoding)**: 
    *   呼叫 `geocoding-api.open-meteo.com`。
    *   將使用者設定的城市名稱（如：Taipei）轉換為精確的緯度 (latitude) 與經度 (longitude)。
2.  **天氣預測 (Weather Forecast)**:
    *   呼叫 `api.open-meteo.com`。
    *   傳入座標，取得當前氣溫與 WMO 氣象代碼。
3.  **狀態映射 (State Mapping)**:
    *   將 WMO 代碼映射至對應的繁體中文描述與 Lucide 圖示。

## 4. 關鍵設計決策

*   **玻璃擬態 (Glassmorphism)**: 透過 `backdrop-filter: blur(12px)` 與半透明背景，使工具能自然融入任何桌布背景。
*   **視窗拖動**: 利用 CSS 屬性 `-webkit-app-region: drag` 讓無邊框視窗依然具備可移動性。
*   **自動更新機制**: 每 30 分鐘自動執行一次 `fetchWeather`，確保資訊時效性，同時符合 Open-Meteo 的頻率限制建議。

## 5. 打包配置 (Packaging)

使用 `electron-builder` 進行打包：
*   **Target**: Portable EXE (免安裝執行檔)。
*   **Output**: 生成於 `release/` 資料夾下，檔案體積優化並包含所有靜態資源。
