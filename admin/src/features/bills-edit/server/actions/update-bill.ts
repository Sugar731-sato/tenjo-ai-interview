"use server";

import { requireAdmin } from "@/features/auth/server/lib/auth-server";
import { getErrorMessage } from "@/lib/utils/get-error-message";
import { type BillEditInput, billEditSchema } from "../../shared/types";
import { updateBillWithSideEffects } from "../services/update-bill-with-side-effects";

export async function updateBill(id: string, input: BillEditInput) {
  try {
    await requireAdmin();
    const validatedData = billEditSchema.parse(input);
    await updateBillWithSideEffects(id, validatedData);
  } catch (error) {
    console.error("Update bill error:", error);
    throw new Error(
      getErrorMessage(error, "テーマの更新中にエラーが発生しました")
    );
  }
}
