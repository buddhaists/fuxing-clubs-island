# 04 提交、推送與建立 PR

## 一、開始前：同步開發分支

```bash
git fetch origin main
git merge --ff-only origin/main
```

- 上一個 PR 已經合併時，這樣就能把開發分支接到最新 `main`，不會有衝突。
- **不要**用 `git reset --hard` 或 `git push --force`，這類動作可能被拒絕，也可能弄丟別人的提交。
- 如果 `--ff-only` 失敗（分支上有尚未合併的提交），改用 `git merge origin/main` 合併。

## 二、提交訊息格式（繁體中文）

```
<類型>: <一句話說明改了什麼>

- 第一項變更與原因
- 第二項變更與原因
```

類型：`feat`（新功能）、`fix`（修正）、`docs`（文件）、`chore`（雜項）。訊息最後加上環境要求的署名行。

## 三、推送

```bash
git push -u origin <開發分支>
```

網路錯誤時最多重試 4 次，每次間隔加長。

## 四、建立 PR（只有使用者明確要求時才做）

1. 先看儲存庫有沒有 PR 範本（`.github/pull_request_template.md` 或 `.github/PULL_REQUEST_TEMPLATE/`），有的話照著標題結構填。
2. PR 標題、內容用繁體中文，包含：
   - **摘要**：這個 PR 做了什麼、為什麼
   - **變更內容**：依檔案列出
   - **注意事項**：會影響舊訪客、需要人工確認的地方
   - **測試**：已做的打勾 `[x]`；需要人工確認的（例如「實際聆聽」「真機測試」）留 `[ ]`
3. 建立後訂閱 PR 動態，檢查有沒有衝突、CI、評論。
4. 回報時給 PR 的完整連結，並提醒「還沒合併，要在 GitHub 上按 Merge pull request」。**我不能自己合併。**

## 五、合併之後

- PR 合併後，下一次修改前先做「一、同步開發分支」。
- 到 GitHub 查部署紀錄，確認網站有更新（見 `05-deploy.md`）：

```bash
gh api "repos/<owner>/<repo>/deployments?per_page=5" --jq '.[] | [.environment, .sha[0:7], .created_at] | @tsv'
```

- 每次修改都開新的 PR，不要重開已經合併的 PR。
