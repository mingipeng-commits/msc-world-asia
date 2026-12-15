# 地中海郵輪之旅 2027（靜態網站）

彭明義與武珊珊 2027/1/7–1/21：維也納、羅馬與 MSC World Asia 地中海郵輪的逐日行程網站。

## 檔案結構

- index.html：主頁面（所有內容）
- assets/style.css：版面與動畫
- assets/app.js：左側導覽、捲動進度條、圖片放大、地圖等互動功能
- assets/maps.js：各日地圖的座標資料
- assets/lock.js：訂位資料的密碼解鎖
- images/：景點照片（Wikimedia Commons，授權與作者列在頁面底部「圖片來源」）與我們自己的航程圖、艙房圖

所有路徑都是相對路徑，直接用瀏覽器打開 index.html 就能看；地圖底圖（OpenStreetMap）、Leaflet 與 Google 字型需要網路。

## 發佈到 GitHub Pages

1. 在 GitHub 建立新的 repository（例如 msc-trip-2027）。
2. 把這個資料夾裡的所有檔案（index.html、assets/、images/、README.md）上傳到 repository 的根目錄：
   - 網頁操作：Add file → Upload files，把檔案拖進去後 Commit。
   - 或用指令：git init、git add .、git commit -m "trip site"、git branch -M main、git remote add origin <repo 網址>、git push -u origin main。
3. 到 repository 的 Settings → Pages。
4. Build and deployment 的 Source 選「Deploy from a branch」，Branch 選「main」、資料夾選「/ (root)」，按 Save。
5. 等 1–2 分鐘，頁面上方會出現網址，通常是 https://<你的帳號>.github.io/<repository 名稱>/。

## 隱私保護

訂位代號、電子機票號碼、會員號碼、保單號碼與訂單號碼都已加密（AES-256-GCM，金鑰由密碼經 PBKDF2-SHA256 60 萬次推導），檔案裡沒有明文，也沒有密碼本身。在「訂位速查」輸入密碼才會在瀏覽器中解密顯示；同一個分頁重新整理仍保持解鎖，關閉分頁或按「重新上鎖」就會隱藏。

## 更新內容

一般文字直接編輯 index.html 即可；更換照片時，把新圖放進 images/ 並沿用相同檔名。加密的號碼需要用原始檔重新產生加密版本才能修改。
