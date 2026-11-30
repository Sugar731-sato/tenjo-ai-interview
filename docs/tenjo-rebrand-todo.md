# TENJO リブランドの TODO

あとの手順でまとめて行う作業を、ここに書きためる。削除はオーナーの許可を得てから行う。

## 手順5で削除

- [x] `web/public/icons/ai-chat.svg`: チャットの AI 側の表示を、丸い「AI」アバター(`MessageAiAvatar`)に置き換えたため、どこからも参照されなくなった(`5092eee7`)。(手順5の W4 で削除済み)

## 手順5で見つかった、あとで判断すること

- [ ] `.dockerignore`: worker の Docker イメージ専用だった。worker を削除したので不要だが、手順5の計画に入っていなかったため残した。
- [ ] `packages/topic-analysis-core` の、分析を実行する部分（`analyze`、`backfill`、`tag-backfill` など）: 使う側はなくなったが、パッケージは公開用の読み取り部分のために残した。切り分けるかどうか。
- [ ] `web/src/features/interview-report/server/loaders/get-public-reports-by-bill-id.ts` の `getPublicReportsByBillId`: 法案ページの件数の読み込みを替えたため、本体のコードからは使われなくなった。
- [ ] `docs/` のトピック分析の設計ドキュメント5本: 経緯の記録として残している。
- [x] 手順5b の候補（会期の表示、チームみらいの賛否のカードなど）: 手順5b で削除済み。

## 手順5b で見つかった、あとで判断すること

- [ ] あとで判断すると決めたもの: MCP 全体、開発用の画面（/dev）、`topic-analysis-core` の分析を実行する部分。
- [ ] 画面を消したあとに残った、データを読む側のコード（DB は触らないため残した）:
  - web の `bill-repository.ts`: `findComingSoonBills`、`findPublishedSupplementaryResolutionsByBillId` など。
  - 法案の読み込みは、賛否（`mirai_stance`）や本文（`content`）も読み続けている。
  - admin の `bill-edit-repository.ts` の動画の更新、`findBillsWithDietSessions`（会期の名前を結合して読む）。
  - キャッシュのタグ `DIET_SESSIONS`。
- [ ] 難易度: 切り替えの画面はなくしたが、データの部分（`bill-difficulty` の型、`get-difficulty-level`、`middleware.ts` の処理）は残している。いつも「ふつう」の文章になる。
- [ ] web の `package.json` で使われなくなった可能性がある依存: `remark-breaks`、`remark-parse`、`remark-rehype`、`unified`、`hast-util-to-jsx-runtime`（法案の本文の表示で使っていた）。

## 手順6 で見つかった、あとで判断すること

- [ ] オープンデータを削除したあとに残ったもの（DB は触らないため残した）:
  - DB の関数 `find_open_data_interview_reports` などと、その統合テスト `tests/supabase/db-function/find-open-data-interview-reports.test.ts`。
  - 公開に同意すると、`is_data_reuse_consented`（二次利用の同意）に、今も `true` が記録される（`use-interview-completion.ts`、`public-status-section.tsx`）。オープンデータの告知はもう出していないので、記録の意味が変わっている。読む側（オープンデータ API）は削除済み。
- [ ] 有識者登録: web の登録の処理は削除した。admin の有識者一覧（`admin/src/features/experts`）と DB の `expert_registrations` は残っている。
- [x] Google アナリティクスの部品は削除した（手順6）。
- [x] 「問題を報告する」ボタンは、`mailto:tenjo@cll.or.jp` として再追加した。
- [ ] 共有画像のバッジ（web のレポート、admin の議案）は、本家の緑のグラデーションのまま。
- [ ] AIのモデルを Anthropic のものにそろえる（手順7の後に行う）。規約・情報開示の文言は「Anthropic社」にそろえ済み。今は OpenAI・Google・Anthropic を Vercel AI Gateway 経由で使っている。
- [ ] **回答の公開機能（本番で実際の回答を集める前に、必ず決める）**: 現状は本家のまま残している。使うかどうかは未決定。
  - 候補: A. 公開機能をすべて隠す／B. 回答者が選んだ場合のみ匿名で公開／テーマごとの公開設定（DB の変更が必要になる可能性が高い）。
  - 現状の動き: 回答者の公開選択（`is_public_by_user`）と、管理者の承認（`is_public_by_admin`。条件を満たすと自動で承認される）が、両方 true のレポートだけが、一覧・公開ページ・共有に出る。
  - 自動公開: 回答者が「公開」を選び、モデレーションのスコアが警告未満で、充実度が50以上だと、提出時に `is_public_by_admin` が自動で true になる（`complete-interview-report.ts`、`auto-publish.ts`）。あとから公開に切り替えたときも同じ。管理者が非公開にしたものは除く。管理者が何もしなくても、条件を満たした回答は公開ページに出る。
  - 画面の誘導: 「公開を許可して提出する」が目立つ主ボタン、「非公開で提出する」が控えめなボタン。
  - 情報開示の「公開を希望する場合：…公開されます」は言い切りで、実際の動き（条件によっては公開されない）とずれている（【要確認】の印あり）。
  - 決定の状態は `docs/tenjo-decisions.md`（備考1）。
  - 決まったら、「【要確認:回答の公開機能の扱いが未決定】」の印（`docs/tenjo-copy-inventory.md` の先頭）を書き換える。

## 手順7 で見つかった、あとで判断すること

- [x] 手順7bで扱う: 審議ステータス、提出日の表示、議案フォームの法案向けの欄、管理画面の一覧の列、Slug の入力例。手順7bで対応した。
- [ ] seed のサンプルと、既存のインタビュー設定の「法案」（`docs/tenjo-copy-inventory.md` の「手順7では変わらないもの」）。
- [ ] `web/src/features/bills/server/repositories/bill-repository.ts` のサーバーのログの文に「議案」（画面には出ない）。
- [ ] `admin/src/features/interview-config/client/components/interview-config-form.tsx` の、使われていない import（`InterviewMode`）の Biome の警告は、手順7より前からある。

## 手順7b で見つかった、あとで判断すること

- [ ] 表示を外して使われなくなったコード（削除するかは、オーナーが判断する）:
  - web: `bill-status-badge.tsx`（開発用の画面 `/dev/features/bills/bill-status-badge` だけが使う）、`shared/utils/bill-status.ts`、`shared/utils/bill-status-group.ts`（とそれぞれのテスト）、`shared/types` の `BILL_STATUS_ORDER` と `getBillStatusLabel`。
  - admin: `shared/constants/bill-config.ts` の `BILL_STATUS_CONFIG`、`shared/types` の `getBillStatusLabel` と `BILL_STATUS_ORDER`。一覧の並べ替えは、URL に `status_order` を直接書けば今も効く。
- [ ] 「法案の種類」のバッジ（`bill-proposal-type-badge.tsx`）は残っている。値が空なら何も出ない（ローカルの DB では、77件すべて空）。フォームの欄は隠したので、新しいテーマでは空のまま。
- [ ] MCP の `update_bill` からは、今も審議ステータスを変えられ、「成立」にするとインタビューが自動で閉じる（MCP は「あとで判断」）。
- [ ] DB に「成立」などの値が入っている既存のテーマは、そのまま残る（ローカルの DB では、introduced 64、enacted 4、in_originating_house 4、rejected 2）。画面には出ない。
