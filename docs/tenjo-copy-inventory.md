# TENJO 文言の棚卸し（手順6）

## 0. 【要記入】【要確認】の印が残っている場所（2026-11-30 更新）

分類 A の修正は終わった。オーナーが決めていない内容は、画面の文言の中に印を入れてある。決まったら、この表の場所を書き換える。規約とプライバシーポリシーは、法務の確認を受けるための「たたき台」。

- 「【要記入: 項目名】」: 未定の内容。
- 「【要確認:回答の公開機能の扱いが未決定】」: 回答の公開機能を使うかどうかが決まっていない（`docs/tenjo-decisions.md` を参照）。回答の公開に関わる説明文に付けた。

### 決まって、文言に入れた内容（2026-11-30）

| 項目 | 内容 |
|---|---|
| 運営者の名称 | TENJO KANAZAWA（規約・ポリシーの運営者、著作権表示「© 2026 TENJO KANAZAWA」） |
| 連絡先・削除の窓口 | tenjo@cll.or.jp（プライバシーポリシーの問い合わせ窓口） |
| 回答の使い道 | 地域の調査・研究 |
| 保存期間 | 調査が終わるまで |
| 問題報告の窓口 | 「問題を報告する」ボタンを、`mailto:tenjo@cll.or.jp` のリンクとして再追加した（レポートの画面2か所、法案ページの共有ボタンの下） |

### 印の数（合計 22 か所: 要記入 10、要確認 12）

| 印 | 項目 | 数 |
|---|---|---|
| 【要確認】 | 回答の公開機能の扱いが未決定 | 12 |
| 【要記入】 | 公開日 | 2 |
| 【要記入】 | 安全管理措置の内容 | 1 |
| 【要記入】 | AIの事業者での取り扱い（保存の期間、学習への利用の有無など） | 1 |
| 【要記入】 | 使用するCookieの内容 | 1 |
| 【要記入】 | 権利の範囲 | 1 |
| 【要記入】 | 責任の範囲 | 1 |
| 【要記入】 | 管轄裁判所 | 1 |
| 【要記入】 | 掲載しているテーマの情報の出典と、整理した人・団体 | 1 |
| 【要記入】 | AIの事業者での学習への利用の有無 | 1 |

### 印の場所（行番号は 2026-11-30 時点。Biome の折り返しで、印が2行に分かれている場所がある。画面では1つの空白として表示される）

| ファイルと行 | 印 |
|---|---|
| `web/src/app/(main)/privacy/page.tsx:25` | 【要記入: 公開日】 |
| `web/src/app/(main)/privacy/page.tsx:69` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/app/(main)/privacy/page.tsx:95` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/app/(main)/privacy/page.tsx:108` | 【要記入: 安全管理措置の内容】 |
| `web/src/app/(main)/privacy/page.tsx:111` | 【要記入: AIの事業者での取り扱い（保存の期間、学習への利用の有無など）】 |
| `web/src/app/(main)/privacy/page.tsx:119` | 【要記入: 使用するCookieの内容】 |
| `web/src/app/(main)/privacy/page.tsx:127` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/app/(main)/terms/page.tsx:26` | 【要記入: 公開日】 |
| `web/src/app/(main)/terms/page.tsx:107` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/app/(main)/terms/page.tsx:129` | 【要記入: 権利の範囲】 |
| `web/src/app/(main)/terms/page.tsx:130` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/app/(main)/terms/page.tsx:158` | 【要記入: 責任の範囲】 |
| `web/src/app/(main)/terms/page.tsx:173` | 【要記入: 管轄裁判所】 |
| `web/src/features/bills/client/components/bill-detail/bill-disclaimer.tsx:8` | 【要記入: 掲載しているテーマの情報の出典と、整理した人・団体】 |
| `web/src/features/interview-config/client/components/interview-consent-modal.tsx:65` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:46` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:161` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:61` | 【要記入: AIの事業者での学習への利用の有無】 |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:72` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:81` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-report/client/components/interview-public-consent-modal.tsx:48` | 【要確認:回答の公開機能の扱いが未決定】 |
| `web/src/features/interview-report/client/components/make-public-modal.tsx:39` | 【要確認:回答の公開機能の扱いが未決定】 |

### 印は入れていないが、まだ決まっていないこと

- **AIの事業者**: 文言は「Anthropic社」にそろえた。実際のモデルは、まだ OpenAI・Google・Anthropic を使っている（Vercel AI Gateway 経由）。モデルを変える手順が終わるまで、文言と実際が食い違う。中継する Vercel 社の書き方も、法務の確認で決める。
- **アクセス解析**: 「アクセス解析なし」に合わせて、Google アナリティクスの部品、GA へ送るイベント、環境変数 `NEXT_PUBLIC_GA_TRACKING_ID` の読み込み、`@next/third-parties` を削除した。

### 手順7で行った修正（`tenjo/step-7`、2026-11-30）

- 呼び方: 法案を「テーマ」、今のテーマ（論点の意味）を「論点」と呼ぶ（案A）。画面の文言（web・admin）と、AIに渡る文（インタビュー・レポート・評価・設定作成・シミュレーションのプロンプト、標準の質問）を書き換えた。DB、変数名（`bill`、`billId`、`themes` など）、コメント、MCP のツールの説明は変えていない。
- 「国会」の言及は、削除するか言い換えた（国会議案情報へのリンク、「国会に提出された注目法案」、「国会で検討されている」、「シェアして国会の議論をオープンに」、核心メッセージの「政治家へ」）。
- 標準の質問: Q1（「今回のテーマのうち…論点を選んでください」）、Q4（「今回のテーマで挙がっている取り組みについて…」）、Q6（「このテーマの取り組みを実際に進めるうえで…」）など。
- 設定を作るプロンプト: 「条文」の例を外し、分析機能の説明の文（「後段の分析で…ラベルとして使われます」）を削除した。
- 手順7のあと、画面と AI に渡る文に残っている「法案」「議案」「国会」は、手順7bで扱うものだけ（審議ステータス、提出日、議案フォームの法案向けの欄、管理画面の一覧の国会会期・提出日の列、Slug の入力例）。

### 手順7bで行った修正（`tenjo/step-7b`、2026-11-30）

- web: 審議ステータスのバッジ、テーマを探す画面の絞り込みのタブ（URL の `status` も）、「審議状況順」の並べ替えを外した。日付は「提出」「成立」を付けずに日付だけにし、並べ替えは「新しい順／古い順」にした。
- 管理画面: 議案フォームの審議ステータス、提出院、法案の種類、ステータス備考、衆議院URL、AIチャットのスイッチを隠した。一覧の「国会会期」「審議ステータス」の列を外し、「法案提出日」を「日付」にした。Slug の入力例を「kanazawa-テーマ名」にした。
- これで、画面に出る「法案」「議案」「国会」は残っていない（開発用の画面、MCP、seed、DB に保存された既存の設定を除く）。

### 手順7では変わらないもの（TODO）

- [ ] seed のサンプルを、金沢向けのテーマに差し替える（`packages/seed` に「法案」「議案」「国会」が約220か所）。
- [ ] 既存のインタビュー設定の「法案」の言葉は、管理画面で手で直す（DB に保存された質問、プロンプトの上書き、論点）。手順7で変わるのは、新しく作るときの標準の文だけ。
- [ ] 開発用の画面（`web/src/app/dev`）のサンプル文に「法案」が12か所残っている（開発用の画面は「あとで判断」）。
- [ ] 分析用のパッケージ（`packages/topic-analysis-core`）のプロンプトに「法案」などが約54か所残っている（分析機能は使っていない。「あとで判断」）。
- [ ] MCP のツールの説明に「議案」などが約34か所残っている（MCP 全体は「あとで判断」）。

### 手順6で行った修正（`tenjo/step-6`）

- 規約・ポリシー: 利用規約とプライバシーポリシーをたたき台にした（オープンデータ、本家の根拠の条文、断定的な責任の表現を外した）。
- インタビューの案内・同意・情報開示・公開と非公開の確認: 回答の使い道と公開する場所を印にした。オープンデータの告知と、分析の開示の文を削除した。
- 完了画面・共有文・共有画像: 「みらい議会」を「TENJO AIインタビュー」に変えた（admin の議案の共有画像は、タブの幅が決まっているので「TENJO」）。共有文のハッシュタグは「#TENJO」。共有画像のロゴは、もとから TENJO のもの。
- フッター・法案ページの免責: 本家のリンク4つと、免責の下の本家の FAQ へのボタンを削除した。著作権表示は「© 2026 【要記入: 運営者の名称】」（LICENSE と README は変えていない）。
- 有識者登録: 完了画面から外し、web の登録の処理を削除した（admin の有識者一覧と DB はそのまま）。
- オープンデータ: `/api/open-data`、`/developers`（データ利用規約・APIの説明）、`features/open-data` を削除した（DB はそのまま）。
- 使われていない `web/src/lib/prompt/**` と `web/src/lib/social-links.ts` を削除した。
- 分類 B（法案→テーマ）は、まだ触っていない（手順7）。

---

## 調査の記録（2026-11-27）

- 調査日: 2026-11-27（ブランチ `tenjo/step-6`、`tenjo/main` の `3b38c41f` から分岐）
- 目的: 公開前に、画面の文言とAIのプロンプトのうち、本家（チームみらい・みらい議会）の前提で書かれているものを洗い出す。（調査の時点では、コードは変更していなかった。修正の結果は、上の「0.」を参照）
- 調べ方: `web/src`、`admin/src`、`packages/shared/src` を、次の語で grep し、該当ファイルを読んで確認した。
  - `チームみらい|みらい議会|政党|Team Mirai|team-mir.ai|team_mirai`
  - `活用|政策検討|政策立案|党内|国会答弁|削除|保存|お問い合わせ|support@`
  - プロンプト: `あなたは|You are` を含むファイルの中の `法案|議案|国会|チームみらい|みらい議会`
- 分類:
  - **A** = 公開前に必ず直す（回答の使い道、運営者、連絡先、データの扱いなど、事実と異なると誤りになるもの）
  - **B** = 「法案」→「テーマ」への書き換え（手順7で行う）
  - **C** = そのままでよい（コメント、テスト、管理者だけが見るものなど）
- 直し方の案の `{{…}}` は、オーナーが決める内容の印。

---

## 1. オーナーが決める項目

A の文言を直すには、次の内容を決める必要がある。決まったら、下の表の `{{…}}` に当てはめる。

| 印 | 決める内容 | 今の文言での前提（本家） | 関係する主な場所 |
|---|---|---|---|
| `{{運営者の名称}}` | サービスを運営する人・団体の名前と種別（個人／任意団体／法人など） | 政治団体「チームみらい」（「当組織」） | プライバシーポリシー、利用規約、データ利用規約、各画面の「チームみらい」 |
| `{{連絡先}}` | 個人情報や規約についての問い合わせ先（メールアドレスまたはフォーム） | `support@team-mir.ai` | プライバシーポリシー、データ利用規約 |
| `{{問題報告の窓口}}` | 「問題を報告する」ボタンの送り先 | 本家の Google フォーム（`forms.gle/wJXXMt6cv2ZdiCgg6`） | レポート画面、法案ページの共有ボタン |
| `{{回答の使い道}}` | 集めた回答を何に使うか（例: 金沢市への提言、イベントでの紹介、報告書） | 「チームみらいの政策検討」「党内での政策検討」「国会での審議」「国会答弁で引用」 | インタビューの案内、同意の画面、情報開示、完了画面、公開・非公開の確認 |
| `{{回答を届ける先}}` | 回答や意見を届ける相手（例: 金沢市、地域の団体）。届けないならその旨 | 「チームみらいを通じて国会に届けられる」 | インタビューの案内 |
| `{{公開する場所}}` | 公開に同意した回答を載せる場所（このサイト、報告書など） | 「みらい議会」上に掲載 | 同意の画面、公開・非公開の確認、情報開示 |
| `{{オープンデータの提供の有無}}` | 回答をオープンデータ（CC BY 4.0）として第三者に配るかどうか | 配る（「みらい議会AIインタビューデータ利用規約」） | プライバシーポリシー、利用規約、データ利用規約、公開の確認画面、/developers |
| `{{保存期間}}` | 個人情報と対話ログの保存期間 | 原則7年間 | プライバシーポリシー |
| `{{保存期間の根拠}}` | 保存期間を決めた理由 | 「政治資金規正法等」（政治団体向けの法律） | プライバシーポリシー |
| `{{削除の窓口}}` | 回答の削除・公開停止を頼むときの方法 | `support@team-mir.ai` に連絡 | プライバシーポリシー |
| `{{AI事業者への送信の説明}}` | 回答を送るAI事業者と、学習に使われるかどうかの説明 | 情報開示に「Anthropic社等の学習に再利用されない」とだけある。プライバシーポリシーには記載がない。実際の設定では、Vercel AI Gateway を通じて OpenAI、Google、Anthropic のモデルを使っている | 情報開示、プライバシーポリシー |
| `{{アクセス解析の有無}}` | Google アナリティクスなどを使うかどうか | 「Googleアナリティクス等」を使用 | プライバシーポリシー |
| `{{有識者登録の扱い}}` | 有識者登録を続けるか、続けるなら誰から連絡するか | 「有識者としてチームみらいから連絡」 | 有識者登録の画面とバナー |
| `{{管轄裁判所}}` | 規約の紛争のときの裁判所 | 東京地方裁判所 | 利用規約、データ利用規約 |
| `{{規約の最終更新日}}` | 各規約・ポリシーの日付 | 2026年7月29日 | プライバシーポリシー、利用規約、データ利用規約 |
| `{{著作権表示}}` | フッターと管理画面のコピーライト表示 | 「© 2025 Team Mirai」「© 2025 チームみらい」 | フッター、管理画面のログイン |
| `{{フッターのリンク}}` | フッターに出すリンク（サービスの説明、FAQ など）。不要なら外す | みらい議会とは／チームみらいについて／寄附で応援する／よくあるご質問（すべて本家のページ） | フッター |
| `{{サービス名}}` | 規約や共有文で使う呼び名（例:「TENJO AIインタビュー」） | 「みらい議会」「みらい議会AIインタビュー」 | 規約、共有文、OGP画像、ページのタイトル |
| `{{OGPのロゴ}}` | 共有画像に入れるロゴ | チームみらいのロゴ（`packages/shared/src/og/ogp-logo.png`） | レポートの共有画像、議案の共有画像（admin） |

---

## 2. 分類A: 公開前に必ず直すもの

### 2-1. 規約・ポリシー

| ファイルと行 | 今の文言 | 分類 | 直し方の案 |
|---|---|---|---|
| `web/src/app/(main)/privacy/page.tsx:13-14` | タイトル「プライバシーポリシー \| みらい議会」、説明「みらい議会のプライバシーポリシー」 | A | 「プライバシーポリシー \| {{サービス名}}」 |
| `web/src/app/(main)/privacy/page.tsx:23` | 「チームみらい（以下「当組織」といいます）における個人情報の取り扱い…」 | A | 「{{運営者の名称}}（以下「運営者」といいます）における…」 |
| `web/src/app/(main)/privacy/page.tsx:27` | 「最終更新日：2026年7月29日」 | A | {{規約の最終更新日}} |
| `web/src/app/(main)/privacy/page.tsx:39` | 「…みらい議会におけるAIインタビュー機能（以下「みらい議会AIインタビュー機能」）を通じて取得される対話ログ、音声データ、および行動履歴」 | A | 「{{サービス名}}を通じて取得される対話ログ…」。音声入力を使わないなら「音声データ」を外す |
| `web/src/app/(main)/privacy/page.tsx:52-58` | 利用目的の一覧（「当組織における政策立案」「情報提供・広告配信」など） | A | {{回答の使い道}} に合わせて書き直す。「政策立案」「広告配信」は使わないなら外す |
| `web/src/app/(main)/privacy/page.tsx:62-100` | 回答内容の扱い（公開／オープンデータ／統計的利用）。「みらい議会AIインタビューデータ利用規約」へのリンク | A | {{公開する場所}}、{{オープンデータの提供の有無}} に合わせる。提供しないなら「オープンデータ」の項を外す |
| `web/src/app/(main)/privacy/page.tsx:115` | 第三者提供の例外（公開とオープンデータ） | A | 同上 |
| `web/src/app/(main)/privacy/page.tsx:125-128` | 安全管理措置（AI処理に伴うデータ保管）。AI事業者への送信の記載がない | A | {{AI事業者への送信の説明}} を足す（送信先、学習に使われるか） |
| `web/src/app/(main)/privacy/page.tsx:134` | 「アクセス解析（Googleアナリティクス等）のためにCookieを使用」 | A | {{アクセス解析の有無}} に合わせる |
| `web/src/app/(main)/privacy/page.tsx:141` | 「法令（政治資金規正法等）に基づき必要な期間（原則7年間）保管」 | A | 「{{保存期間の根拠}}に基づき{{保存期間}}保管した後…」 |
| `web/src/app/(main)/privacy/page.tsx:155-157` | 「…みらい議会AIインタビュー機能の回答公開の停止等のご相談は…」「support@team-mir.ai」 | A | {{削除の窓口}}、{{連絡先}} |
| `web/src/app/(main)/terms/page.tsx:14-15,23,32` | 「利用規約 \| みらい議会」「みらい議会（以下「本サービス」）をご利用いただく場合…」 | A | {{サービス名}} に置き換える |
| `web/src/app/(main)/terms/page.tsx:28` | 「最終更新日：2026年7月29日」 | A | {{規約の最終更新日}} |
| `web/src/app/(main)/terms/page.tsx`（全体） | 「当組織」が誰かの定義がない | A | 冒頭で「{{運営者の名称}}（以下「運営者」）」と定める |
| `web/src/app/(main)/terms/page.tsx:74` | 「目的外利用：「みらい議会」の趣旨（国会提出法案等の関連テーマ）を著しく逸脱した…」 | A | 「{{サービス名}}の趣旨（金沢に関するテーマ）を…」 |
| `web/src/app/(main)/terms/page.tsx:108-127` | 回答の公開とオープンデータ提供。「みらい議会AIインタビューデータ利用規約」へのリンク | A | {{公開する場所}}、{{オープンデータの提供の有無}} |
| `web/src/app/(main)/terms/page.tsx:143` | 「当組織内において、サービス向上、政策立案、不正対策…で利用」 | A | {{回答の使い道}} |
| `web/src/app/(main)/terms/page.tsx:196` | 「東京地方裁判所を第一審の専属的合意管轄裁判所とします」 | A | {{管轄裁判所}} |
| `web/src/app/(main)/developers/interview-data-terms/page.tsx:11-13,21` | 「みらい議会AIインタビューデータ利用規約」 | A | オープンデータを提供するなら {{サービス名}} に置き換える。提供しないならページごと不要（/developers の扱いと合わせて判断） |
| `web/src/app/(main)/developers/interview-data-terms/page.tsx:31` | 「本規約は、政治団体「チームみらい」（以下「当組織」）が運営する「みらい議会」の…」 | A | {{運営者の名称}}、{{サービス名}} |
| `web/src/app/(main)/developers/interview-data-terms/page.tsx:92-94` | 出典表示「みらい議会AIインタビュー（チームみらい）」「https://gikai.team-mir.ai/」 | A | {{サービス名}}（{{運営者の名称}}）、このサイトのURL |
| `web/src/app/(main)/developers/interview-data-terms/page.tsx:156,165` | 東京地方裁判所、support@team-mir.ai | A | {{管轄裁判所}}、{{連絡先}} |

### 2-2. インタビューの案内・同意・情報開示

| ファイルと行 | 今の文言 | 分類 | 直し方の案 |
|---|---|---|---|
| `web/src/features/interview-config/client/components/interview-landing-section.tsx:16` | 「チームみらいの政策検討に活用」 | A | 「{{回答の使い道}}に活用」 |
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:41` | 「寄せられた回答はチームみらいの政策検討に活用します」 | A | 「寄せられた回答は{{回答の使い道}}に活用します」 |
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:46` | 「ご意見はチームみらいを通じて国会に届けられる可能性があります」 | A | 「ご意見は{{回答を届ける先}}に届けられる可能性があります」。届けないなら項目ごと外す |
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:162` | 「いただいたご意見は、政策研究や国会での審議に活用し、みらい議会上に公開される可能性があります。」 | A | 「…{{回答の使い道}}に活用し、{{公開する場所}}に公開される可能性があります。」 |
| `web/src/features/interview-config/client/components/interview-consent-modal.tsx:62` | 「回答データは党内での政策検討に利用します。」 | A | 「回答データは{{回答の使い道}}に利用します。」 |
| `web/src/features/interview-config/client/components/interview-consent-modal.tsx:65` | 「…公開を許可した場合、のちにみらい議会に全文が掲載される場合があります。」 | A | 「…{{公開する場所}}に全文が掲載される場合があります。」 |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:39` | 「…今後の政策検討における基礎資料として活用いたします。…客観性の高い政策立案に役立てる…」 | A | {{回答の使い道}} |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:61` | 「入力されたデータがAIモデル（Anthropic社等）の学習に再利用されることはありません。」 | A | {{AI事業者への送信の説明}}（実際の送信先は OpenAI、Google、Anthropic） |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:65` | 「回答内容は、党内における政策検討、およびAIを用いた統計的分析に限定して活用いたします。」 | A | {{回答の使い道}} |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:69` | 「AIを用いた分析手法およびそのプロセスについては…適宜その詳細を開示」 | A | 分析機能は手順5で削除済み。分析をしないなら文を外すか書き換える |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:78` | 「…国会答弁等において引用・活用される場合があります。」 | A | 「…{{回答の使い道}}において引用・活用される場合があります。」 |
| `web/src/features/interview-config/server/components/interview-disclosure-page.tsx:82` | 「回答データは「みらい議会」上に掲載され、他のユーザーが閲覧可能な状態で公開されます。」 | A | 「…{{公開する場所}}に掲載され…」 |
| `web/src/features/interview-report/client/components/interview-public-consent-modal.tsx:51` | 「公開を許可した場合、今後みらい議会にあなたのご意見の要約とインタビュー原文が匿名で掲載されることがあります。」 | A | 「…{{公開する場所}}に…」 |
| `web/src/features/interview-report/client/components/interview-public-consent-modal.tsx:60` | 「非公開で提出した場合でも、ご意見は党内での政策検討に活用させていただきます。」 | A | 「…ご意見は{{回答の使い道}}に活用させていただきます。」 |
| `web/src/features/interview-report/client/components/make-public-modal.tsx:42` | 「公開を許可した場合、今後みらい議会に…匿名で掲載されることがあります。」 | A | 同上（{{公開する場所}}） |
| `web/src/features/interview-report/client/components/make-public-modal.tsx:49` | 「非公開で提出した場合でも、ご意見は党内での政策検討に活用させていただきます。」 | A | {{回答の使い道}} |
| `web/src/features/interview-report/client/components/make-private-modal.tsx:58` | 「チームみらい党内での政策検討に最大限活用させていただきます。」 | A | 「{{回答の使い道}}に最大限活用させていただきます。」 |
| `web/src/features/interview-report/client/components/consent-check-list-item.tsx:30-38` | 「公開を許可した内容は、「みらい議会AIインタビューデータ利用規約」に基づき、第三者にオープンデータとして提供されることがあります。…」 | A | {{オープンデータの提供の有無}}。提供しないなら文ごと外す |
| `web/src/features/interview-report/server/components/report-complete-page.tsx:79` | 「いただいた声は政策検討に最大限活用します」 | A | 「いただいた声は{{回答の使い道}}に最大限活用します」 |

### 2-3. 有識者登録・問い合わせ・共有

| ファイルと行 | 今の文言 | 分類 | 直し方の案 |
|---|---|---|---|
| `web/src/features/interview-report/client/components/expert-registration-modal.tsx:103,125` | 「政策検討のために、有識者としてチームみらいから連絡をする可能性があります。登録情報は公開されません。」 | A | {{有識者登録の扱い}}（「{{運営者の名称}}から連絡をする可能性があります」）。続けないなら登録機能の扱いを別に判断 |
| `web/src/features/interview-report/client/components/expert-registration-banner.tsx:24` | 「現場の知見を法案に活かすため、…今後チームみらいから追加のインタビューをお願いする場合があります。」 | A | 同上（「法案」は B としても手順7で書き換え） |
| `web/src/config/external-links.ts:5` + `web/src/features/interview-report/shared/components/report-problem-button.tsx:19` + `web/src/features/bills/client/components/share/bill-share-buttons-client.tsx:31,63` | 「問題を報告する」の送り先が本家の Google フォーム（`REPORT`） | A | {{問題報告の窓口}} |
| `web/src/features/report-reaction/client/components/report-share-modal.tsx:36-37` | 共有文「みらい議会AIインタビュー「…」」 | A | 「{{サービス名}}「…」」 |
| `web/src/features/bills/client/utils/share.ts:22` | 共有文の末尾「#みらい議会」 | A | 「#{{サービス名のハッシュタグ}}」または外す |
| `web/src/features/bills/client/utils/share-handlers.ts:34` | 端末の共有機能のタイトル「みらい議会」 | A | {{サービス名}} |
| `web/src/app/api/og/report/route.tsx:152,160` | レポートの共有画像に「みらい議会」バッジとチームみらいのロゴ | A | {{サービス名}}、{{OGPのロゴ}} |
| `admin/src/features/bills-edit/server/utils/render-share-image.tsx:148,177` | 議案の共有画像（admin で作る）に「みらい議会」とチームみらいのロゴ | A | 同上 |

### 2-4. フッター・ページのタイトル・その他

| ファイルと行 | 今の文言 | 分類 | 直し方の案 |
|---|---|---|---|
| `web/src/components/layouts/footer/footer.config.ts:22-42` + `web/src/config/external-links.ts:6-11` | フッターのリンク「みらい議会とは」「チームみらいについて」「寄附で応援する」「よくあるご質問」（すべて本家のページへ） | A | {{フッターのリンク}}。本家の寄附ページなどへのリンクは外す |
| `web/src/components/layouts/footer/footer.tsx:130` | 「© 2025 Team Mirai All rights Reserved」 | A | {{著作権表示}}。LICENSE の元の著作権表示は残す |
| `admin/src/app/login/page.tsx:24` | 「© 2025 チームみらい. All rights reserved.」 | A | {{著作権表示}} |
| `web/src/features/bills/client/components/bill-detail/bill-disclaimer.tsx:12` | 「掲載されている法案情報は、国会に提出された議案などの公開情報を基に、チームみらいがAIを活用しながら背景情報を整理したものです。掲載法案は主に、内閣提出法案…」 | A | テーマの説明として書き直す（「掲載しているテーマは{{運営者の名称}}が…」）。法案の説明は不要 |
| `web/src/features/bills/client/components/bill-detail/bill-disclaimer.tsx:17` | 「「AI自動生成版」の記事は…「チームみらいの賛否」は党が作成しており…議員立法…」 | A | 手順5bで記事本文と賛否を削除したので、文ごと外す |
| `web/src/features/bills/client/components/bill-detail/bill-disclaimer.tsx:25` | 「…また、AIチャットは不正確または誤解を招く回答を生成する可能性があります。」 | A | 「AIチャット」は手順5bで削除済み。「AIインタビュー」に直すか、その文を外す |
| `web/src/app/(main)/bills/page.tsx:6` | ページのタイトル「法案を検索する \| みらい議会」 | A | 「テーマを探す \| {{サービス名}}」（B と一緒に直す） |
| `web/src/app/(main)/developers/page.tsx:16-18,32,42,103` | 「開発者向け \| みらい議会」「みらい議会のソースコード」「みらい議会では、AIインタビューに寄せられた法案への意見を…オープンデータとして公開しています。」 | A | /developers は「あとで判断」の対象。残すなら {{サービス名}}、{{オープンデータの提供の有無}} に合わせる |
| `web/src/app/(developers)/developers/open-data-api/page.tsx:5-7` | 「オープンデータAPI \| みらい議会」 | A | 同上 |
| `web/src/app/api/open-data/interviews/route.ts:28` | APIのエラーメッセージ「みらい議会AIインタビューデータ利用規約に同意の上…」 | A | 同上 |

---

## 3. 分類B: 「法案」→「テーマ」への書き換え（手順7で実施済み。審議ステータスなどは手順7b）

画面の「法案」「議案」「国会」は数が多いため、ファイルごとにまとめる。手順7で1か所ずつ書き換える。

### 3-1. 利用者が見る画面（web）

| ファイルと行 | 今の文言（代表例） | 分類 | 直し方の案 |
|---|---|---|---|
| `web/src/features/interview-config/client/components/interview-lp-page.tsx:91,152,171,300` | 「法案についてのAIインタビュー」「国会で検討されている…について」「法案詳細はこちら」「法案詳細に戻る」 | B | 「テーマについてのAIインタビュー」「…について」「テーマの詳細はこちら」 |
| `web/src/features/interview-config/client/components/interview-landing-section.tsx:25,92` | 「法案の当事者・有識者の方へ」「本法案についてのご意見を」 | B | 「テーマの当事者・有識者の方へ」「このテーマについてのご意見を」 |
| `web/src/app/(main)/bills/[id]/interview/page.tsx:31` | ページの説明「法案についてのAIインタビュー - …」 | B | 「テーマについてのAIインタビュー - …」 |
| `web/src/features/interview-session/client/components/interview-chat-client.tsx:181` | 「法案についてのAIインタビューを開始します。」 | B | 「テーマについてのAIインタビューを開始します。」 |
| `web/src/features/interview-report/client/components/interview-public-consent-modal.tsx:55`、`make-public-modal.tsx:46` | 「さまざまな意見が公開されることで、より深い法案議論が実現できます。」 | B | 「…より深い議論が実現できます。」 |
| `web/src/features/interview-report/client/components/expert-registration-banner.tsx:17` | 「法案の有識者の方へ」 | B | 「テーマの有識者の方へ」（A の判断と合わせる） |
| `web/src/features/interview-report/client/components/public-opinions-list.tsx:189`、`server/components/bill-interview-opinions-section.tsx:41` | 「法案に寄せられた意見」 | B | 「テーマに寄せられた意見」 |
| `web/src/features/interview-report/server/components/public-report-page.tsx:51` | パンくず「法案詳細」 | B | 「テーマの詳細」 |
| `web/src/app/(main)/report/[reportId]/page.tsx:28` | 名前がないときの代わりの表示「法案」 | B | 「テーマ」 |
| `web/src/features/report-reaction/client/components/report-share-modal.tsx:94` | 「法案に対する意見をシェアしよう」 | B | 「テーマに対する意見をシェアしよう」 |
| `web/src/app/(main)/bills/page.tsx`、`web/src/features/bills/server/components/bills-list-page.tsx`（10か所） | 「法案を検索する」、一覧の見出し・絞り込み・「国会議案情報へ」のリンクなど | B | 「テーマを探す」など。国会議案情報へのリンクは外す |
| `web/src/features/bills/client/components/bill-search-overlay.tsx`（7か所） | 検索の画面の「法案」 | B | 「テーマ」 |
| `web/src/app/(main)/page.tsx`（4か所）、`web/src/features/bills/server/components/featured-bill-section.tsx`（3）、`interview-open-bill-section.tsx`（2）、`category-tabs.tsx`（2）、`bill-list-section.tsx`（2） | トップの各セクションの見出し・説明の「法案」 | B | 「テーマ」 |
| `web/src/features/bills/client/components/bill-list/bill-search-card.tsx`（3）、`compact-bill-card.tsx`（2） | カードの「法案」 | B | 「テーマ」 |
| `web/src/features/bills/shared/utils/bill-status.ts`（3）、`bill-status-group.ts`（3） | 審議ステータスの名前（「提出前」「成立」など） | B | テーマに審議ステータスを出すかどうかと合わせて判断 |
| `web/src/features/user-topic-analysis/server/components/bill-opinions-page.tsx`（3）、`client/components/respondent-list.tsx`（1） | レポート一覧の「法案」 | B | 「テーマ」 |
| `web/src/app/(main)/bills/[id]/page.tsx`（2）、`preview/bills/[id]/page.tsx`（2） | ページのタイトル・説明の「法案」 | B | 「テーマ」 |

### 3-2. AIのプロンプト

チームみらい・みらい議会への言及はない。「法案」「国会」がテーマの前提として使われている。

| ファイルと行 | 今の文言（代表例） | 分類 | 直し方の案 |
|---|---|---|---|
| `packages/shared/src/interview-prompts/bulk-mode.ts:26,34,109-111,142-147` | 「法案に関する質問のみに集中してください」「もしこの法案が成立したら…」「## 法案情報 / 法案名 / 法案要約」「## 法案に関する知識」 | B | 「テーマに関する質問のみに…」「もしこの取り組みが実現したら…」「## テーマ情報 / テーマ名 / テーマの要約」 |
| `packages/shared/src/interview-prompts/loop-mode.ts:28,104-109` | 同様（「法案に関する質問のみに…」「## 法案に関する知識」） | B | 同上 |
| `packages/shared/src/interview-prompts/targeted-mode.ts:37,123-128` | 同様 | B | 同上 |
| `packages/shared/src/interview-prompts/summary.ts:35-38,67,88,94` | 「## 法案情報」「法案に関連する職務経験」「議案を検討する人（政策担当者…）」「主張が法案に対して示すもの」 | B | 「テーマ」に置き換え。「政策担当者」は {{回答の使い道}} に合わせる |
| `packages/shared/src/interview-prompts/common-sections.ts:24,30-39` | 「もしこの法案が成立したら…」「法案に対する意見形成に役立つレベル」「法案の政策論から離れた」「では法案の制度としては…」 | B | 「テーマ」「取り組み」に置き換え |
| `packages/shared/src/interview-prompts/bill-clarification-guidance.ts:2-22`（11か所） | 「法案内容の誤認検知と補足」全体 | B | 「テーマの内容の誤認」として書き換え |
| `packages/shared/src/moderation/build-moderation-prompt.ts`（2か所）、`content-richness/build-content-richness-prompt.ts`（1か所） | 回答の評価で「法案」を前提にしている箇所 | B | 「テーマ」 |
| `admin/src/features/interview-config/server/utils/build-config-generation-prompt.ts`（10か所）、`shared/utils/default-questions-template.ts`（6か所） | インタビュー設定を作るときのプロンプトと、質問のひな形 | B | 「テーマ」 |
| `admin/src/features/interview-simulation/shared/utils/*.ts`（合計28か所） | シミュレーション用の人物像・役割のプロンプト | B | 「テーマ」（管理者だけが使う機能なので、優先度は低い） |

### 3-3. 管理画面（admin）

| ファイルと行 | 今の文言（代表例） | 分類 | 直し方の案 |
|---|---|---|---|
| `admin/src/features/bills-edit/client/components/bill-form-fields.tsx`（13か所） | 議案フォームのラベル（「議案名」「提出日」「提出院」など） | B | 「テーマ名」など。テーマに不要な欄の扱いも合わせて判断 |
| `admin/src/features/bills-edit/client/components/bill-form-fields.tsx:416` | 入力例「議案の補足情報やチームみらいの仮説などを入力」 | B | 「テーマの補足情報などを入力」 |
| `admin/src/app/(protected)/bills/**`、`features/bills/**`、`features/interview-config/**` の画面 | 「議案管理」「議案一覧」など | B | 「テーマ管理」など |
| `admin/src/features/mcp/server/tools/*.ts`（合計約30か所） | MCP ツールの説明の「議案」 | B | MCP 全体を残すかどうか（あとで判断）と合わせる |

---

## 4. 分類C: そのままでよいもの

| ファイルと行 | 今の文言 | 分類 | 理由 |
|---|---|---|---|
| `web/src/config/fork-notice.ts:8,13` | 「これは政党チームみらいが運営しているものではありません」 | C | 必須の免責文。変えない |
| `LICENSE`、`README.md` の冒頭 | 元の著作権表示、fork 元の表示 | C | 必須。変えない |
| `web/src/config/external-links.ts:12` `FORK_GUIDELINES_NOTE` | 本家の fork ガイドラインへのリンク（/developers から） | C | /developers の扱いと合わせて判断（「あとで判断」） |
| `*.test.ts`、`*.test.tsx`（`share.test.ts`、`interview-consent-modal.test.tsx` など約10ファイル） | テストの中の「みらい議会」「チームみらい」 | C | 画面に出ない。A を直すときに、合わせてテストも直す |
| `web/src/app/(developers)/layout.tsx:23`、`web/src/app/(main)/developers/page.tsx:55,94`、`web/src/components/layouts/legal-page-layout.tsx:7`、`web/src/features/open-data/client/components/open-data-api-reference.tsx:46` | 「Team Mirai デザインシステム…」というコメント | C | コメント。画面に出ない |
| `web/src/app/api/open-data/**`、`web/src/features/open-data/**`、`web/src/features/bills/shared/utils/hide-unpublished-stance.ts`、`packages/shared/src/mirai-stance/*.ts`、`admin/src/features/interview-config/server/services/close-public-interviews.ts:11` | 「チームみらいの賛否」などのコメント | C | コメント。賛否や open-data のコードを消すときに一緒に消える |
| `admin/src/features/bills-edit/shared/utils/share-image-frame.ts:33` | コメント「「みらい議会」タブの背景を描く」 | C | コメント（画像の文字は A で直す） |
| `web/src/lib/prompt/**`（`top-chat-system.ts`、`bill-chat-system-*.ts`、`shared-sections.ts` など） | 「あなたは「みらい議会」プラットフォーム上で動作する…」 | C | 手順5bで「AIに質問する」チャットを削除したため、どこからも使われていない（テストのひな形以外）。削除の候補 |
| `web/src/lib/social-links.ts` | チームみらいのSNSのURL | C | どこからも使われていない。削除の候補 |
| `packages/topic-analysis-core/src/**` のプロンプト | 分析用のプロンプトの「法案」 | C | 分析機能は使っていない（「あとで判断」） |
| `web/src/app/dev/**` | 開発用の画面のサンプル文 | C | 開発用の画面（「あとで判断」） |

---

## 5. 調査で気づいたこと

- **AI事業者への送信**: プライバシーポリシーには、回答をAI事業者に送ることが書かれていない。情報開示のページには「Anthropic社等」とだけある。実際の設定では、Vercel AI Gateway を通じて OpenAI、Google、Anthropic のモデルを使っている（`packages/shared/src/ai` など）。{{AI事業者への送信の説明}} を決めて、両方に正しく書く必要がある。
- **分析の記述**: 情報開示のページ（`interview-disclosure-page.tsx:69`）に「AIを用いた分析手法…を開示する」とあるが、分析機能は手順5で削除した。
- **削除済みの機能を前提にした文**: 法案ページの免責（`bill-disclaimer.tsx:17,25`）は、手順5bで削除した「AI自動生成版の記事」「チームみらいの賛否」「AIチャット」に触れている。
- **使われなくなったコード**: `web/src/lib/prompt/**` と `web/src/lib/social-links.ts`、`external-links.ts` の `ABOUT_NOTE`・`DONATION`・`TEAM_MIRAI_ABOUT`（フッターを直すと使われなくなる）。削除するかは、オーナーが判断する。
