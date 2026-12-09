// turns any tag into a url-safe form.
export function tagSlug(tag: string) {
  return tag
    .toLowerCase()
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "") // é → e (sorry french people)
    .replace(/[^\p{L}\p{N}]+/gu, "-") // anything else → "-"
    .replace(/^-+|-+$/g, "");
}
