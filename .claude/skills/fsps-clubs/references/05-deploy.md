# 05 部署：GitHub Pages 與 Vercel

這類網站是純靜態網頁，沒有建置步驟，兩個平台都能免費部署。建議兩個都設定：GitHub Pages 當主站，Vercel 當備份鏡像。

## 一、GitHub Pages

使用者在 GitHub 儲存庫設定：

1. **Settings → Pages**。
2. **Source** 選 **Deploy from a branch**，分支選 `main`、資料夾選 `/ (root)`，按 **Save**。
3. 幾分鐘後網址會是 `https://<帳號>.github.io/<儲存庫名稱>/`。

之後每次合併到 `main` 都會自動部署。確認方式：

```bash
gh api "repos/<owner>/<repo>/deployments?per_page=5" --jq '.[] | [.environment, .sha[0:7], .created_at] | @tsv'
gh api repos/<owner>/<repo>/deployments/<部署 id>/statuses --jq '.[0] | [.state, .environment_url] | @tsv'
```

出現 `github-pages` 而且狀態是 `success`，就代表已經上線。

## 二、Vercel（一定要從 GitHub 匯入）

**請使用者照下列步驟操作**（我沒有使用者的 Vercel 帳號權限）：

1. 登入 [vercel.com](https://vercel.com/)，點 **Create New**（或 **Add New…**）→ **Project**。
2. 在 **Import Git Repository** 找到儲存庫，按 **Import**。
   - 找不到儲存庫：點 **Adjust GitHub App Permissions**，在 GitHub 上授權 Vercel 存取這個儲存庫。要用**儲存庫擁有者**的 GitHub 帳號授權。
3. 設定：

   | 欄位 | 設定 |
   |---|---|
   | Project Name | 想要的名稱，會變成 `<名稱>.vercel.app` |
   | Framework Preset | **Other** |
   | Root Directory | `./` |
   | Build Command | 留空 |
   | Output Directory | 留空 |

4. 按 **Deploy**，約半分鐘完成。
5. 儲存庫根目錄放 `templates/vercel.json`（`cleanUrls`、`trailingSlash` 設定）。

**確認是否接上 GitHub**：在 Vercel 的 **Deployments** 頁面，部署來源應該顯示 commit 編號和 `main`。如果顯示「>_ vercel deploy」或「CLI」，代表那是手動上傳的，不會自動同步。

## 三、Vercel 沒有同步的排查

| 現象 | 原因 | 解法 |
|---|---|---|
| GitHub 部署紀錄只有 `github-pages`，沒有 Vercel | Vercel 專案沒有連結 GitHub，或是用 CLI 建立的 | 依「二」重新從 GitHub 匯入 |
| Vercel 部署清單都是「>_ vercel deploy」 | 專案是用 CLI 上傳的，連結 Git 後也不會補部署 | 在 Deployments 頁面右上角「⋯」→ **Create Deployment** → 輸入 `main`；或刪掉專案重新匯入 |
| 「Connect Git Repository」打勾了，但合併後仍沒有新部署 | GitHub App 沒有這個儲存庫的權限，或 Vercel 帳號連結的 GitHub 帳號不是儲存庫擁有者 | 到 Settings → Git 確認連結的儲存庫；重新授權 GitHub App；最乾淨的做法是刪掉重新匯入 |
| 網站還是舊畫面 | 瀏覽器快取 | Ctrl+Shift+R（Mac：Cmd+Shift+R）強制重新整理 |

## 四、重新建立 Vercel 專案（想沿用原本網址時）

`<名稱>.vercel.app` 網址被舊專案佔著時，新專案拿不到同一個名稱：

1. 舊專案 → **Settings** → **General** → 最底下 **Delete Project**（程式碼都在 GitHub，刪掉不會損失）。
2. 依「二」從 GitHub 匯入，**Project Name 填跟舊專案一樣的名稱**。
3. 刪除後到新專案部署完成前，Vercel 網址會打不開幾分鐘，GitHub Pages 照常可用。

## 五、不要做的事

- **不要用 README 的「Deploy with Vercel」按鈕來同步現有網站**：它會在使用者的 GitHub 複製一份新的儲存庫，之後 Vercel 跟的是副本。
- **不要對舊部署按 Redeploy 來更新**：它只會重新部署舊的檔案。
- 這個環境的網路通常連不到 `*.vercel.app` 和 `*.github.io`，無法直接打開網站確認，要靠 GitHub 部署紀錄與使用者截圖判斷。
