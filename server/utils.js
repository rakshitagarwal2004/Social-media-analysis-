export function cleanText(text = "") {
  // Normalize whitespace, keep paragraphs
  return text
    .replace(/\r/g, "")
    .replace(/\t/g, " ")
    .replace(/\u00a0/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function isPdf(mimetype = "") {
  return mimetype === "application/pdf";
}

export function isImage(mimetype = "") {
  return /^image\//.test(mimetype);
}
