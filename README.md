# 學生運動員管理系統

網球專項的本機運動員管理介面。以瀏覽器開啟 `index.html` 即可使用；目前資料保存在該瀏覽器的 `localStorage`，沒有雲端同步。

## 功能

- 團隊總覽、選手名單、訓練處方與訓練日誌
- 跳躍監控與網球體能評估紀錄
- 訓練日誌記錄每次擊球總數，並提供近 7 日、選手累計及全隊統計
- 網球技術戰術、場上體能與重量訓練處方範本
- 整合報告與選手名單 CSV 匯出
- 響應式深藍色介面

## 網球體能測驗指標

評估頁提供 T-test、5-0-5 變向、20 公尺衝刺、Hit-and-Turn Tennis Test、Yo-Yo 間歇恢復測驗（IR1）、重複衝刺能力（RSA）、CMJ、發球速度與準確度、握力，以及肩腕活動度等項目的紀錄欄位。訓練日誌可記錄訓練時間與 session-RPE，計算 session-RPE 負荷。

訓練日誌可記錄每次擊球總數，並彙總到儀表板、選手摘要與 CSV 匯出。運動處方依訓練目標帶入動作範例，包含 EXOS 垂直／水平方向能力、多方向與旋轉、場上體能，以及從 Exercise Data 動作庫整理的下肢推拉、上肢水平／垂直推拉、核心、跳躍、奧舉和藥球選擇。

測驗成績會受到年齡、性別、競技程度及測驗流程影響；系統不使用單一通用門檻。應固定場地、設備、熱身、測驗方向及流程，優先比較個人重測趨勢。

## 參考資料

- ITF, [Fitness Testing](https://www.world.tennis/media/2295/conditioning-fitness-testing.pdf)（2019）：網球專項體能測驗流程與 20 公尺衝刺等測驗。
- Schneider et al., [Change-of-Direction Speed Assessments and Testing Procedures in Tennis: A Systematic Review](https://pubmed.ncbi.nlm.nih.gov/37616539/)（2023）：網球變向測驗，包括常見的 5-0-5 測驗變化與可靠度限制。
- Bilić et al., [Exercise-Induced Fatigue Impairs Change of Direction Performance and Serve Precision among Young Male Tennis Players](https://www.mdpi.com/2075-4663/11/6/111)（2023）：年輕網球選手疲勞前後 T-test 與發球準確度。

此專案的範例選手資料為模擬資料；正式使用前請以授權資料取代。
