"use server";
import { revalidatePath } from "next/cache";
import { addExcluded } from "@/lib/exclude-server";
import { resetIndex } from "@/lib/posts";

export async function excludePost(id: string) {
  // never let visitors on the live site edit your archive.
  if (process.env.NODE_ENV !== "development") throw new Error("Not allowed");
  addExcluded(id);
  resetIndex();
  revalidatePath("/archives", "layout");
}
