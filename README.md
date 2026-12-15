# CorneliusUI

> Mobile-first **RWD** & **ESG-oriented** lightweight semantic CSS (`~3 KB` gzip, zero external CDN) and Web Components design system for **Vue 3**, **Quasar**, **Spring Boot**, and **.NET**.

---

## 🌐 線上元件庫與互動 Demo（免本機啟動 `npm`）

* **元件庫手冊（`cui-*` Playground，本倉庫 GitHub Pages）**：👉 [https://yefangwong.github.io/cornelius-ui/](https://yefangwong.github.io/cornelius-ui/)
* **Vue 3 企業遷移與 Web Components 展台**：👉 [https://yefangwong.github.io/cornelius-ui-vue3-demo/](https://yefangwong.github.io/cornelius-ui-vue3-demo/)

---

## 🎯 核心設計哲學：RWD 行動友善 × ESG 綠色軟體 × 底層純淨

在經歷過 Vue、Quasar 與 Tailwind CSS 等企業級前端專案實戰後，**CorneliusUI** 選擇了一條 **「底層純淨、上層務實」** 的開源路線：

1. **📱 行動裝置友善（Mobile-First & RWD）**
   * 內建響應式網格（`cui-grid-*`）、防溢出卡片容器（Card Grid）與足夠的觸控點擊熱區，確保手機與平板瀏覽時無水平捲軸、不擠壓變形。
2. **🌱 符合 ESG 與數位減碳（Green Software）**
   * **極輕量體積**：純自研語意 CSS（`tokens.css` + `cui-*`）與原生瀏覽器動畫，不綁定肥大的第三方 CSS 框架，大幅縮減傳輸頻寬與終端渲染耗能（CSS gzip 僅數 KB 級）。
   * **零外網 CDN 依賴**：100% 離線就緒（Air-Gapped Ready），減少跨網域請求與碳足跡，同時符合金融與企業內網資安隔離規範。
3. **🧱 跨技術棧可攜性（Framework-Agnostic Core + 務實 Quasar 整合）**
   * **底層 Core Layer**：純 CSS Tokens、語意樣式與標準 W3C Web Components（`.ce.vue` Shadow DOM），可直接用於 **Vue 3**、**Spring Boot / Thymeleaf**、**ASP.NET Core (.NET 8+)** 或純靜態網頁。
   * **上層 Adapter Layer**：在進階 Vue 3 互動元件（如大型表單、單選卡片封裝等）可依市場與專案實際需求務實結合 **Quasar Framework**，不為教條主義重複造輪子。

---

## 📂 目錄結構

```text
cornelius-ui/
├── LICENSE                # MIT License (2015-2026)
├── package.json           # cornelius-ui 套件定義 (ESM / CSS exports)
├── index.html             # 線上元件庫手冊 (cui-* Playground)
└── src/
    ├── index.js           # Web Components 註冊入口 (<cornelius-button>)
    ├── index.css          # CorneliusUI 樣式總入口
    ├── tokens.css         # 設計系統 Design Tokens (色彩、間距、圓角、陰影)
    ├── typography.css     # 字體與等寬數字排版規範
    ├── styles/            # 純自研 cui-* 元件 CSS（零框架依賴層）
    └── components/        # Vue 3 / Web Components (.ce.vue, .vue, Quasar 封裝)
```

---

## 🚀 快速引入

### 1. 純 CSS / 靜態頁 / Spring Boot / ASP.NET Core
直接引入 `src/index.css`（或打包後的 CSS Bundle），即可在 HTML 中使用 `cui-btn`、`cui-input`、`cui-card`、`cui-badge`、`cui-grid` 等語意化 Class。

### 2. Vue 3 / Vite 專案
```javascript
import { registerCorneliusWebComponents } from 'cornelius-ui';
// 或直接引入 src/index.css 與 src/index.js
registerCorneliusWebComponents();
```

---

## 🌱 Origin & Dedication

Originally created in 2015 as *Gift Project (`gt`)* with a simple wish to be a blessing to others, and dedicated in gratitude to faith and family. Refactored and open-sourced in 2026 as **CorneliusUI**.

---

## 📜 License

Released under the [MIT License](./LICENSE).
