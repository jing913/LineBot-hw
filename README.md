# 揪影 LINE 電影查詢 Bot

揪影是一個使用 JavaScript / Node.js 製作的 LINE Bot，串接 TMDB API，讓使用者可以直接在 LINE 查詢電影資訊。

使用者可以透過 Quick Reply 按鈕或文字輸入查詢熱門電影、最近上映電影，也可以直接輸入電影名稱搜尋電影。

本專案部署於 Render，程式碼管理於 GitHub。

## 專案展示

以下為 LINE Bot 實際操作畫面。

<!-- prettier-ignore -->
| 最近上映查詢 | 電影名稱搜尋 | 熱門電影查詢 | Quick Reply 按鈕 |
|---|---|---|---|
| <img src="./assets/demo-now-playing.png" width="210" alt="最近上映查詢畫面"> | <img src="./assets/demo-search-slam-dunk.png" width="210" alt="搜尋灌籃高手畫面"> | <img src="./assets/demo-popular.png" width="210" alt="熱門電影查詢畫面"> | <img src="./assets/demo-quick-reply.png" width="210" alt="Quick Reply 按鈕畫面"> |

## 立即體驗（加入好友）

你可以透過掃描下方 QR Code 或搜尋 LINE ID，將「揪影 Bot」加入好友進行體驗：

<img src="./assets/line-qrcode.png" width="180" alt="LINE QR Code">

LINE ID：@603emjco

**提醒：** 本專案部署於 Render 免費方案，若系統閒置一段時間會自動進入休眠。
第一次傳送訊息時，Bot 可能需要等待約 30 ~ 50 秒進行喚醒，請耐心稍候。

## 功能介紹

使用者可以透過文字指令或 Quick Reply 按鈕查詢電影資料。

### 熱門電影

查詢目前熱門電影排行。

可透過輸入關鍵字使用：

```text
熱門電影
```

或點選 Quick Reply 按鈕：🔥 熱門電影

### 最近上映

查詢近期上映電影。

可透過輸入關鍵字使用：

```text
最近上映
```

或點選 Quick Reply 按鈕：🆕 最近上映

### 搜尋電影

依照使用者輸入的電影名稱搜尋電影。

可透過輸入關鍵字使用：

```text
搜尋電影 灌籃高手
```

```text
灌籃高手
```

### 使用說明

顯示 Bot 的操作方式。

可透過輸入關鍵字使用：

```text
使用說明
```

或點選 Quick Reply 按鈕：📝 使用說明

## 回覆內容

查詢成功時，Bot 會先回覆查詢提示文字，再以 LINE Flex Message 卡片顯示電影資料。

卡片內容包含：

- 電影海報
- 電影名稱
- 上映日期
- 評分
- 電影簡介
- 前往 TMDB 查看詳細資料的連結

如果電影沒有海報，會顯示「暫無海報」圖片。

## Quick Reply 按鈕

Bot 提供以下 Quick Reply 按鈕，方便使用者快速操作：

- 🔥 熱門電影
- 🆕 最近上映
- 🔍 搜尋電影
- 📝 使用說明

## 錯誤與例外處理

本專案包含基本錯誤處理：

- 找不到電影時，提示使用者確認電影名稱或更換關鍵字
- TMDB API 查詢失敗時，回覆查詢失敗提示
- 使用者傳送圖片、貼圖等非文字訊息時，提示目前僅支援文字訊息

## 使用技術

- 開發語言：JavaScript
- 執行環境：Node.js
- 核心套件：
  - linebot
  - axios
  - dotenv
- 外部 API：TMDB API
- 雲端部署：Render
- 版本控制：GitHub

## 主要檔案說明

### index.js

負責接收 LINE 使用者訊息，並依照使用者輸入的指令呼叫對應功能。

### commands/movie.js

負責呼叫 TMDB API，取得熱門電影、最近上映電影與搜尋電影資料，並將結果整理成 LINE Flex Message 卡片或錯誤提示訊息。

### templates/movieFlex.js

負責設定 LINE Flex Message 電影卡片版型。

### templates/movieQuickReply.js

負責設定 LINE Quick Reply 按鈕。

## 環境變數

本專案使用環境變數管理機密資料，部署到 Render 時需設定以下變數：

```env
CHANNEL_ID=your_line_channel_id
CHANNEL_SECRET=your_line_channel_secret
CHANNEL_ACCESS_TOKEN=your_line_channel_access_token
TMDB_ACCESS_TOKEN=your_tmdb_read_access_token
```

## 部署平台

本專案部署於 Render，並使用 GitHub 進行版本控制。

Render 免費方案閒置一段時間後可能會休眠，因此第一次使用時可能需要等待服務重新啟動。

## 備註

本專案為 LINE Bot 作業作品，主要練習 LINE Messaging API、Node.js 後端程式設計、第三方 API 串接、Flex Message 設計與雲端部署。
