"use server";
import { revalidatePath } from "next/cache";
import { addExcluded } from "@/lib/exclude";
import { resetIndex } from "@/lib/posts";

export async function excludePost(id: string) {
  // Never let visitors on the live site edit your archive.
  if (process.env.NODE_ENV !== "development") throw new Error("Not allowed");
  addExcluded(id);
  resetIndex();                           // forget the cached post list
  revalidatePath("/archives", "layout");  // re-render archive pages
}
