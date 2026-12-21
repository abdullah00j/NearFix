const allowedTags = new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "UL",
  "OL",
  "LI",
  "STRONG",
  "B",
  "EM",
  "I",
  "U",
  "A",
  "BR",
  "BLOCKQUOTE",
]);

export function sanitizeContentHtml(html: string) {
  if (typeof DOMParser === "undefined") return "";
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const cleanChildren = (parent: ParentNode) => {
    for (const node of Array.from(parent.childNodes)) {
      if (node.nodeType === Node.TEXT_NODE) continue;
      if (!(node instanceof HTMLElement)) {
        node.remove();
        continue;
      }
      if (!allowedTags.has(node.tagName)) {
        const fragment = document.createDocumentFragment();
        while (node.firstChild) fragment.append(node.firstChild);
        node.replaceWith(fragment);
        continue;
      }
      if (node.tagName === "A") {
        const href = node.getAttribute("href") ?? "";
        if (/^https?:\/\//i.test(href)) {
          node.setAttribute("href", href);
          node.setAttribute("rel", "noopener noreferrer");
          node.setAttribute("target", "_blank");
        } else node.removeAttribute("href");
      }
      for (const attr of Array.from(node.attributes)) {
        if (!(
          node.tagName === "A" && ["href", "rel", "target"].includes(attr.name)
        ))
          node.removeAttribute(attr.name);
      }
      cleanChildren(node);
    }
  };
  cleanChildren(parsed.body);
  return parsed.body.innerHTML;
}
