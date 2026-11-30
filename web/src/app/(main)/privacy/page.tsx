import type { Metadata } from "next";
import { Container } from "@/components/layouts/container";
import {
  LegalList,
  LegalPageLayout,
  LegalParagraph,
  LegalSectionTitle,
} from "@/components/layouts/legal-page-layout";

export const metadata: Metadata = {
  title: "プライバシーポリシー | TENJO AIインタビュー",
  description: "TENJO AIインタビューのプライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      className="bg-transparent pt-24 md:pt-12"
      title="プライバシーポリシー"
      enLabel="Privacy Policy"
      description="TENJO KANAZAWA（以下「運営者」といいます）における個人情報の取り扱いについてご説明します。"
    >
      <Container className="space-y-8">
        <p className="text-sm text-mirai-text-muted">
          最終更新日：【要記入: 公開日】
        </p>

        <section className="space-y-4">
          <LegalSectionTitle>1. 個人情報の定義</LegalSectionTitle>
          <LegalParagraph>
            個人情報とは、以下のような情報であって、特定の個人を識別することができるものを指します。
          </LegalParagraph>
          <LegalList
            items={[
              "氏名、年齢、性別、住所、電話番号、職業、メールアドレス",
              "個人ごとに割り当てられたIDやパスワード、その他識別可能な記号",
              "運営者の提供するサービスであるTENJO AIインタビュー（以下「本サービス」といいます。）を通じて取得される対話ログ、および行動履歴",
              "他の情報と容易に照合することができ、それにより特定の個人を識別できることとなるもの",
            ]}
          />
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>2. 個人情報の収集方法と使用範囲</LegalSectionTitle>
          <LegalParagraph>
            個人情報をご提供いただく際には、ユーザーの同意に基づいて行うことを原則とします。また、運営者は、以下に定める目的での利用を除き、個人情報を無断で利用することはありません。
          </LegalParagraph>
          <LegalList
            items={[
              "本サービスの運営およびそれに伴うユーザーとのやりとり・情報提供",
              "本サービスの安全な運営に必要な不正対策",
              "本サービスの改善・新規開発",
              "地域の調査・研究",
              "本サービスに係る情報提供",
              "上記の各利用目的に必要な各種調査・分析",
              "「3. 第三者への情報提供について」に定める場合における第三者への開示・提供",
            ]}
          />
          <LegalParagraph>
            なお、本サービスを通じて運営者が取得した回答内容については、運営者は、以下の通り取り扱います。
          </LegalParagraph>
          <LegalList
            items={[
              {
                id: "publish",
                content: (
                  <>
                    <span className="font-semibold text-slate-800">公開：</span>
                    ユーザーが回答時に公開に同意した場合に限り、公開されることがあります。本人が公開に同意しなかった回答内容は、第三者に公開または提供されることはありません。【要確認:回答の公開機能の扱いが未決定】
                  </>
                ),
              },
              {
                id: "statistics",
                content: (
                  <>
                    <span className="font-semibold text-slate-800">
                      統計的利用：
                    </span>
                    取得したデータは、個人を特定できない統計情報に加工した上で、第三者へ公表する場合があります。
                  </>
                ),
              },
            ]}
          />
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>3. 第三者への情報提供について</LegalSectionTitle>
          <LegalParagraph>
            以下のいずれかに該当する場合を除き、個人情報を第三者に開示・提供することはありません。
          </LegalParagraph>
          <LegalList
            items={[
              "本サービスを通じて運営者が取得した回答内容を、本人が公開に同意した範囲で公開する場合【要確認:回答の公開機能の扱いが未決定】",
              "AIによる対話の処理のため、回答内容をAIの事業者に送信する場合（「4. 安全管理措置」を参照）",
              "ユーザー本人の同意がある場合",
              "統計的なデータなど、個人を特定できない状態で提供する場合",
              "法令に基づく開示請求（裁判所・警察等）があった場合",
              "不正アクセスや規約違反など、緊急の対応が必要と判断された場合",
            ]}
          />
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>4. 安全管理措置</LegalSectionTitle>
          <LegalParagraph>
            個人情報の適切な管理を行うために、【要記入: 安全管理措置の内容】。
          </LegalParagraph>
          <LegalParagraph>
            本サービスでは、AIによる対話の処理のため、回答内容をAIの事業者（Anthropic社）に送信します。【要記入:
            AIの事業者での取り扱い（保存の期間、学習への利用の有無など）】
          </LegalParagraph>
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>5. Cookie（クッキー）について</LegalSectionTitle>
          <LegalParagraph>
            当ウェブサイトでは、サービスの提供に必要な範囲でCookieを使用します。アクセス解析のためのCookieは使用しません。【要記入:
            使用するCookieの内容】
          </LegalParagraph>
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>6. 保管期間と廃棄</LegalSectionTitle>
          <LegalParagraph>
            取得した個人情報および対話ログは、調査が終わるまで保管した後、適切な方法で廃棄・削除します。なお、本人の同意に基づき公開された回答内容のうち、運営者が管理していない情報は、廃棄・削除を行うことができないため、継続して公開されることがあります。【要確認:回答の公開機能の扱いが未決定】
          </LegalParagraph>
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>7. 改訂と通知</LegalSectionTitle>
          <LegalParagraph>
            本ポリシーは必要に応じて改訂されます。改訂内容はウェブサイトへの掲載をもって効力を生じるものとし、個別の通知は行いません。
          </LegalParagraph>
        </section>

        <section className="space-y-4">
          <LegalSectionTitle>8. お問い合わせ窓口</LegalSectionTitle>
          <LegalParagraph>
            個人情報の確認・修正・削除、または本サービスの回答公開の停止等のご相談は、下記までご連絡ください。
          </LegalParagraph>
          <LegalParagraph>tenjo@cll.or.jp</LegalParagraph>
        </section>
      </Container>
    </LegalPageLayout>
  );
}
