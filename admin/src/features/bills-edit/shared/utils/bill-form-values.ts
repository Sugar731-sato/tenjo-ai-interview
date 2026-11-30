import type { BillCreateInput, BillEditInput, BillUpdateInput } from "../types";

/**
 * TENJO の議案フォームで隠している、法案向けの欄。
 *
 * テーマには意味がないため画面に出さない。DB で必須の status と
 * originating_house は、新規作成では下の決まった値を入れる。
 * 編集では送らないので、DB に入っている今の値が変わらない。
 * status を送らないため、「成立」によるインタビューの自動クローズも起きない。
 */
export const HIDDEN_BILL_FIELDS = [
  "status",
  "originating_house",
  "proposal_type",
  "status_note",
  "shugiin_url",
  "use_knowledge_source_in_chat",
] as const;

/** 新規作成で、隠している必須の欄に入れる値 */
export const NEW_BILL_HIDDEN_DEFAULTS = {
  status: "in_originating_house",
  originating_house: "HR",
} as const satisfies Pick<BillCreateInput, "status" | "originating_house">;

/** 新規作成フォームの初期値。today は YYYY-MM-DD */
export function buildBillCreateDefaultValues(today: string): BillCreateInput {
  return {
    name: "",
    ...NEW_BILL_HIDDEN_DEFAULTS,
    proposal_type: null,
    status_note: null,
    submitted_date: today,
    thumbnail_url: null,
    share_thumbnail_url: null,
    shugiin_url: null,
    slug: null,
    is_featured: false,
    is_review_completed: false,
    article_kind: "standard",
    diet_session_id: null,
    knowledge_source: "",
    use_knowledge_source_in_chat: false,
  };
}

/** 編集の送信内容から、隠している欄を取り除く（DB の今の値を変えないため） */
export function toBillEditPayload(data: BillUpdateInput): BillEditInput {
  const payload: Partial<BillUpdateInput> = { ...data };
  for (const field of HIDDEN_BILL_FIELDS) {
    delete payload[field];
  }
  return payload as BillEditInput;
}
