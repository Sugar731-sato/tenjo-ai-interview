import { describe, expect, it } from "vitest";
import {
  type BillUpdateInput,
  billCreateSchema,
  billEditSchema,
} from "../types";
import {
  buildBillCreateDefaultValues,
  HIDDEN_BILL_FIELDS,
  toBillEditPayload,
} from "./bill-form-values";
import { shouldAutoCloseInterviewOnBillStatus } from "./should-auto-close-interview";

describe("buildBillCreateDefaultValues", () => {
  it("隠している必須の欄に、審議中（提出院）と衆を入れる", () => {
    const values = buildBillCreateDefaultValues("2026-11-30");

    expect(values.status).toBe("in_originating_house");
    expect(values.originating_house).toBe("HR");
    expect(values.submitted_date).toBe("2026-11-30");
  });

  it("名前を入れれば、新規作成のスキーマを通る", () => {
    const values = {
      ...buildBillCreateDefaultValues("2026-11-30"),
      name: "テスト",
    };

    const parsed = billCreateSchema.parse(values);
    expect(parsed.status).toBe("in_originating_house");
    expect(parsed.originating_house).toBe("HR");
  });

  it("新規作成の status では、インタビューの自動クローズが起きない", () => {
    const { status } = buildBillCreateDefaultValues("2026-11-30");
    expect(shouldAutoCloseInterviewOnBillStatus(status)).toBe(false);
  });
});

describe("toBillEditPayload", () => {
  // DB に「成立」の値が入っているテーマを編集した場合
  const existing: BillUpdateInput = {
    name: "既存のテーマ",
    status: "enacted",
    originating_house: "HC",
    proposal_type: "member",
    status_note: "メモ",
    submitted_date: "2026-01-01",
    thumbnail_url: null,
    share_thumbnail_url: null,
    shugiin_url: "https://example.com",
    slug: "kanazawa-test",
    is_featured: true,
    is_review_completed: false,
    article_kind: "standard",
    diet_session_id: null,
    knowledge_source: "補足",
    use_knowledge_source_in_chat: true,
  };

  it("隠している欄を送らない（DB の今の値を変えない）", () => {
    const payload = toBillEditPayload(existing);

    for (const field of HIDDEN_BILL_FIELDS) {
      expect(payload).not.toHaveProperty(field);
    }
  });

  it("画面に出している欄は、そのまま送る", () => {
    const payload = toBillEditPayload(existing);

    expect(payload).toMatchObject({
      name: "既存のテーマ",
      submitted_date: "2026-01-01",
      slug: "kanazawa-test",
      is_featured: true,
      knowledge_source: "補足",
    });
  });

  it("編集のスキーマを通り、status を含まないので自動クローズが起きない", () => {
    const parsed = billEditSchema.parse(toBillEditPayload(existing));

    expect(parsed).not.toHaveProperty("status");
    expect(parsed).not.toHaveProperty("originating_house");
  });

  it("元の入力を書き換えない", () => {
    const input = { ...existing };
    toBillEditPayload(input);

    expect(input.status).toBe("enacted");
    expect(input.originating_house).toBe("HC");
  });
});
