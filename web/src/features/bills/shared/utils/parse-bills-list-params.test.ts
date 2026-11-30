import { describe, expect, it } from "vitest";
import {
  type BillsListParams,
  buildBillsListQuery,
  parseBillsListParams,
} from "./parse-bills-list-params";

const defaults: BillsListParams = {
  query: "",
  tagId: null,
  sort: "new",
  interviewOnly: false,
};

describe("parseBillsListParams", () => {
  it("何も無ければ既定に倒す", () => {
    expect(parseBillsListParams({})).toEqual(defaults);
  });

  it("すべてのパラメータを読む", () => {
    expect(
      parseBillsListParams({
        q: "ガソリン",
        tag: "zeikin",
        sort: "old",
        interview: "1",
      })
    ).toEqual({
      query: "ガソリン",
      tagId: "zeikin",
      sort: "old",
      interviewOnly: true,
    });
  });

  // URL 直打ちでページを壊せないようにする。
  it("不正な並び順は既定に倒す", () => {
    const parsed = parseBillsListParams({
      sort: "popular",
    });
    expect(parsed.sort).toBe("new");
  });

  it("配列で来たら先頭を採る", () => {
    expect(
      parseBillsListParams({ q: ["a", "b"], sort: ["old", "new"] })
    ).toMatchObject({ query: "a", sort: "old" });
  });

  it("前後の空白を落とす", () => {
    expect(parseBillsListParams({ q: "  ガソリン  " }).query).toBe("ガソリン");
  });

  it("空文字のタグは「すべて」扱いにする", () => {
    expect(parseBillsListParams({ tag: "   " }).tagId).toBeNull();
  });

  it("interview は 1 のときだけ真", () => {
    expect(parseBillsListParams({ interview: "1" }).interviewOnly).toBe(true);
    expect(parseBillsListParams({ interview: "true" }).interviewOnly).toBe(
      false
    );
    expect(parseBillsListParams({ interview: "0" }).interviewOnly).toBe(false);
  });
});

describe("buildBillsListQuery", () => {
  it("既定だけならクエリを付けない", () => {
    expect(buildBillsListQuery(defaults, {})).toBe("");
  });

  it("既定値はURLに出さない", () => {
    expect(buildBillsListQuery(defaults, { sort: "new" })).toBe("");
  });

  it("差し替えた値だけ載せる", () => {
    expect(buildBillsListQuery(defaults, { sort: "old" })).toBe("?sort=old");
  });

  it("他の絞り込みを保ったまま1つだけ差し替える", () => {
    const current: BillsListParams = {
      ...defaults,
      query: "税",
      tagId: "zeikin",
    };

    expect(buildBillsListQuery(current, { sort: "old" })).toBe(
      "?q=%E7%A8%8E&tag=zeikin&sort=old"
    );
  });

  it("インタビュー絞り込みは 1 で載せる", () => {
    expect(buildBillsListQuery(defaults, { interviewOnly: true })).toBe(
      "?interview=1"
    );
  });

  it("タグを外せる", () => {
    const current: BillsListParams = { ...defaults, tagId: "zeikin" };
    expect(buildBillsListQuery(current, { tagId: null })).toBe("");
  });

  it("parse と往復して同じ状態に戻る", () => {
    const current: BillsListParams = {
      query: "ガソリン",
      tagId: "zeikin",
      sort: "old",
      interviewOnly: true,
    };
    const queryString = buildBillsListQuery(current, {});
    const parsed = Object.fromEntries(
      new URLSearchParams(queryString.slice(1))
    );

    expect(parseBillsListParams(parsed)).toEqual(current);
  });
});
