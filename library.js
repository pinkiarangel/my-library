/* =====================================================================
   学習ライブラリ ── 教材リスト
   ---------------------------------------------------------------------
   ★ 新しいテキストを追加するには？
     1. 作った HTML ファイルを「texts」フォルダに入れる
     2. 下の books 配列に、{ } のブロックを1つコピーして書き足す
     3. 保存して index.html を開き直す（これだけ！）

   各項目の意味：
     title    … タイトル（必須）
     subtitle … サブタイトル・ひとこと説明
     file     … texts フォルダ内のファイル名（必須）
     level    … 難易度ラベル（例: "入門" "基礎" "実践"）
     tags     … 検索・分類用のキーワード（いくつでも）
     color    … カードの色テーマ（"blue" "green" "amber" "red" "purple" のどれか）
     date     … 追加日や更新日（表示用の自由記述）
   ===================================================================== */

const books = [
  {
    title: "はじめての AI エージェント",
    subtitle: "Claude で「自分専用の働き手」をつくる（プログラミング不要）",
    file: "ai_agent_beginner.html",
    level: "入門",
    tags: ["AIエージェント", "初心者", "ノーコード", "Claude", "ハンズオン"],
    color: "green",
    date: "2026-06"
  },
  {
    title: "Claude 完全入門",
    subtitle: "基礎から AI エージェント構築まで",
    file: "claude_textbook.html",
    level: "基礎〜実践",
    tags: ["Claude", "プロンプト", "Projects", "Artifacts", "MCP", "API", "エージェント"],
    color: "blue",
    date: "2026-06"
  },
  {
  title: "Claude Fable 5 でできること",
  subtitle: "「任せて待つ」AI の新時代",
  file: "claude_fable5_textbook.html",
  level: "基礎",
  tags: ["Claude Fable 5", "新モデル", "AIエージェント", "ビジネス活用", "2026"],
  color: "amber",
  date: "2026-06"
  },
  {
  title: "三大AIアシスタント仕事術",
  subtitle: "Copilot・Gemini・Claude ── 使い分けの教科書",
  file: "ai_three_tools_textbook.html",
  level: "基礎〜実践",
  tags: ["Copilot", "Gemini", "Claude", "使い分け", "ビジネス活用", "比較"],
  color: "purple",
  date: "2026-06"
  },
  {
  title: "Copilot 完全活用マニュアル",
  subtitle: "日常業務から Copilot Studio のエージェント作成まで",
  file: "copilot_complete_manual.html",
  level: "基礎〜実践",
  tags: ["Copilot", "Copilot Studio", "AIエージェント", "Microsoft 365", "ハンズオン"],
  color: "blue",
  date: "2026-06"
  },
  {
  title: "Domo 完全マニュアル",
  subtitle: "Magic ETL・Beast Mode・カード作成のすべて",
  file: "domo_complete_manual.html",
  level: "入門〜実践・リファレンス",
  tags: ["Domo", "Magic ETL", "Beast Mode", "BI", "ダッシュボード", "データ分析"],
  color: "amber",
  date: "2026-06"
  },
  {
  title: "経営指標 完全用語事典",
  subtitle: "EPS・ROE からニッチ指標まで、引いて分かる辞書型テキスト",
  file: "management_metrics_textbook.html",
  level: "入門〜実践・リファレンス",
  tags: ["経営指標", "財務分析", "ROE", "EPS", "PER", "決算書", "投資", "KPI"],
  color: "red",
  date: "2026-06"
  },
  {
  title: "統計検定2級 完全合格テキスト",
  subtitle: "初学者ゼロから合格まで ── 記述統計・確率・推定・検定を網羅",
  file: "statistics_grade2_textbook.html",
  level: "入門〜合格",
  tags: ["統計検定2級", "統計学", "資格対策", "確率分布", "仮説検定", "区間推定"],
  color: "green",
  date: "2026-06"
  },
  {
  title: "Sakana AI の思想と技術",
  subtitle: "「AIのアベンジャーズ」をつくる日本発スタートアップ",
  file: "sakana_ai_textbook.html",
  level: "入門",
  tags: ["Sakana AI", "デイビッド・ハ", "集合知", "RSI", "AI科学者", "日本のAI"],
  color: "blue",
  date: "2026-06"
  },
  {
  title: "本当の休み方",
  subtitle: "ストレスと自律神経を理解する ── ハードワーカーのための休養の教科書",
  file: "true_rest_textbook.html",
  level: "入門",
  tags: ["休養", "ストレス", "自律神経", "ポリヴェーガル理論", "メンタルヘルス", "疲労回復", "セルフケア"],
  color: "green",
  date: "2026-06"
  },
  /* ↓↓↓ 新しい教材はこの下にコピーして追加 ↓↓↓
  {
    title: "ここにタイトル",
    subtitle: "ここに説明",
    file: "your_file.html",
    level: "入門",
    tags: ["タグ1", "タグ2"],
    color: "amber",
    date: "2026-07"
  },
  */
];
