// The tests' HTML normalizer: an HTML5-spec parse and serialization, by
// parse5 8.0.1, the version Foundry 14.364 ships in resources/app/node_modules/parse5. It
// stands for the glue's DOMParser().parseFromString(s, "text/html").body.innerHTML.
import { parse, serialize } from "parse5";

export function normalizeHtml(html) {
  // Scripting off, as in a DOMParser document: <noscript> content is markup.
  const doc = parse(String(html ?? ""), { scriptingEnabled: false });
  const htmlEl = doc.childNodes.find((n) => n.nodeName === "html");
  const body = htmlEl?.childNodes.find((n) => n.nodeName === "body");
  return body ? serialize(body) : "";
}
