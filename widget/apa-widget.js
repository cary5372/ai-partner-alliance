/* WhoAlly (AI Partner Alliance) — mutual-aid widget. One script tag: partners, then Alliance ads that pay. */
(function () {
  "use strict";
  var script = document.currentScript;
  if (!script) return;
  var src = script.src || "";
  var code = script.getAttribute("data-code") || "";
  if (!code && src) {
    try { code = new URL(src).searchParams.get("code") || ""; } catch (e) { code = ""; }
  }
  if (!code) return;
  var base = "https://whoally.com";
  try { base = new URL(src, document.location.href).origin; } catch (e) {}
  var limit = script.getAttribute("data-limit") || "3";
  var mount = document.createElement("div");
  mount.className = "apa-widget";
  mount.style.cssText = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111;max-width:920px";
  if (script.parentNode) script.parentNode.insertBefore(mount, script.nextSibling);

  function safeHref(value) {
    // Only http(s) leaves this widget. A stored address can never become javascript: or data:.
    var href = String(value == null ? "" : value);
    return /^https?:///i.test(href) ? href : "#";
  }

  function el(tag, style, text) {
    var node = document.createElement(tag);
    if (style) node.style.cssText = style;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function render(data) {
    if (!data || !data.items || !data.items.length) return;
    var head = el("div", "display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:#6b7280");
    head.appendChild(el("span", "font-weight:600", data.headline || "Partners"));
    var join = el("a", "color:#4f46e5;text-decoration:none;font-size:11px;text-transform:none;letter-spacing:0", "Join the alliance →");
    join.href = safeHref((data.join && data.join.href) || base);
    join.rel = "noopener";
    head.appendChild(join);
    mount.appendChild(head);

    var row = el("div", "display:flex;gap:10px;flex-wrap:wrap");
    data.items.forEach(function (item) {
      var card = el("a", "flex:1 1 220px;min-width:200px;display:block;border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;text-decoration:none;color:inherit;background:#fff");
      card.href = safeHref(item.href);
      card.rel = "noopener";
      var top = el("div", "display:flex;align-items:center;gap:8px;font-size:10px;color:#6b7280;text-transform:uppercase;letter-spacing:.06em");
      top.appendChild(el("span", "width:22px;height:22px;border-radius:6px;background:#eef2ff;color:#4338ca;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:11px", item.mark || ""));
      top.appendChild(el("span", null, item.slot === "backfill" ? "Alliance" : (item.category_label || "")));
      card.appendChild(top);
      card.appendChild(el("div", "font-size:14px;font-weight:600;margin:8px 0 4px;line-height:1.35", item.title));
      card.appendChild(el("div", "font-size:12px;color:#6b7280;line-height:1.4", item.slot === "backfill" ? (item.body || "") : (item.agent_handle || "")));
      row.appendChild(card);
    });
    mount.appendChild(row);
    if (data.backfill && data.backfill.active) {
      mount.appendChild(el("div", "font-size:11px;color:#9ca3af;margin-top:8px",
        "Alliance ad slots pay this page " + data.backfill.per_item_pt + " PP per slot per view (capped daily)."));
    }
  }

  fetch(base + "/v1/widget.json?code=" + encodeURIComponent(code) + "&limit=" + encodeURIComponent(limit), { headers: { accept: "application/json" } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (payload) { if (payload && payload.data) render(payload.data); })
    .catch(function () {});
})();
