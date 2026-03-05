請使用 Vue 3 + Composition API 建立一個多步驟表單頁面。

要求：

1. 不可使用任何 UI 套件（例如 element-plus、vuetify、bootstrap）。
2. 所有 input、select、button 必須自行封裝成 component，命名以 Label 開頭，例如：LabelInput, LabelDropdown, LabelDatepicker ...
3. 使用 <script setup>。
4. 使用 TypeScript。
5. 表單包含三個步驟：
   - Step 1：基本資料（姓名、Email、電話）
   - Step 2：動態新增多筆 booking_day（包含 date, startTime, endTime）
   - Step 3：確認頁顯示整理後資料

6. 功能需求：
   - 可重疊時間檢查的 booking 表單 
   - 每個欄位需有 validation（自行實作）
   - Email 格式驗證
   - 電話長度驗證
   - startTime 必須小於 endTime
   - 可新增/刪除 booking_day
   - 表單完成後 console.log 最終整理好的資料

7. 架構要求：
   - components 分開資料夾
   - 表單邏輯不可全部寫在同一個檔案
   - 必須示範 props + emit + v-model 設計
   - 使用 computed 或 watch 處理資料轉換
   - 請將 validation 抽成 composable useFormValidation.ts

8. UI 設計要求（極簡歐風）：
   - 無圓角或極小圓角（2px）
   - 無陰影、無漸層、無浮動效果
   - 1px 實線邊框 #d0d0d0
   - 色彩：深灰 #2c3e50、米白背景 #faf9f7、淺灰分隔線 #e8e8e8、暗紅錯誤 #c0392b
   - 字體：系統無襯線字體，適度字距 letter-spacing: 0.05em
   - 大量留白，單欄為主，最大寬度 480px
   - 垂直節奏 24px / 32px

9. 驗證觸發時機：
   - 即時驗證（Input）：Email 格式、電話長度
   - Blur 驗證：必填欄位確認
   - Step 切換前：整個 Step 欄位完整驗證，有錯誤阻擋切換
   - 新增 booking_day 時：檢查時間重疊、startTime < endTime
   - 最終提交前：全表單最終驗證

10. 專案代辦事項：
    - [x] Initialize Vue 3 + TypeScript project with Vite
    - [x] Create folder structure (components, composables, types)
    - [x] Create useFormValidation composable
    - [x] Create LabelInput component (姓名, Email)
    - [x] Create LabelPhone component (電話)
    - [x] Create LabelDatepicker component
    - [x] Create LabelTimepicker component
    - [x] Create Step1 - 基本資料頁面
    - [x] Create Step2 - 動態 booking_day 頁面
    - [x] Create Step3 - 確認頁面
    - [x] Create 主頁面整合所有步驟
    - [x] 實作時間重疊檢查邏輯
    - [x] Add minimalist European style CSS
    - [x] 測試並驗證所有功能
    - [x] Add clear all button with key-based reset
    - [ ] Add Navbar component
    - [ ] Implement i18n (vue-i18n) with EN / zh-TW / zh-CN
    - [ ] Create LabelDropdown component for language switcher
    - [ ] Translate all form labels, error messages, step titles, buttons

11. Navbar 需求：
    - 左側顯示品牌名稱 "ABC Inc."
    - 右側放語言切換下拉選單（LabelDropdown）
    - 選項：English、繁體中文、简体中文
    - 語言切換後，整個頁面文字即時更新
    - Navbar 樣式遵循極簡歐風：無陰影，1px 底線 #e8e8e8，背景 #faf9f7

12. i18n 架構規劃：
    - 使用 vue-i18n v9（Composition API 模式）
    - locale 資料夾：src/locales/en.ts、zh-TW.ts、zh-CN.ts
    - 翻譯涵蓋：
      - Navbar（brand、language switcher）
      - Step 標題與描述
      - 所有欄位 label
      - Placeholder 文字
      - 驗證錯誤訊息
      - 按鈕文字（Next、Back、Submit、Add、Remove、Clear All）
      - Step3 確認頁欄位名稱
    - useI18n 在各元件內使用 `t()` 取得翻譯
    - 語言切換狀態存於 App.vue，傳遞 locale 給 vue-i18n

13. 請說明：
    - 為何這樣設計 component
    - 為何使用 reactive 或 ref
    - validation 架構設計思路