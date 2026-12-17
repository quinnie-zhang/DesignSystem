// SGDS_Component block → OnReady → JavaScript node.
// JavaScript node inputs (all Text): HostId, TagName, Attributes, Content, ListenTo
//   HostId     = Host.Id            (Host is the Container inside the block)
//   TagName    = TagName            (e.g. "sgds-button")
//   Attributes = Attributes         (JSON object, e.g. {"variant":"outline","size":"sm"})
//   Content    = Content            (inner HTML: text, <sgds-...> children, slots. Trusted markup only.)
//   ListenTo   = ListenTo           (comma-separated SGDS events, e.g. "sgds-change,sgds-input")
// Calls the block's client action HandleEvent(EventName, Value, Detail).

var host = document.getElementById($parameters.HostId);
if (!host) { return; }

var tag = ($parameters.TagName || "").trim().toLowerCase();
if (tag.indexOf("sgds-") !== 0) {
  console.warn("SGDS_Component: TagName must start with 'sgds-', got:", $parameters.TagName);
  return;
}

var el = document.createElement(tag);

function applyAttributes(target, json) {
  if (!json) { return; }
  var attrs;
  try { attrs = JSON.parse(json); } catch (e) {
    console.warn("SGDS_Component: Attributes is not valid JSON:", json);
    return;
  }
  Object.keys(attrs).forEach(function (name) {
    var v = attrs[name];
    if (v === true) { target.setAttribute(name, ""); }
    else if (v === false || v === null || v === undefined) { target.removeAttribute(name); }
    else if (typeof v === "object") { target.setAttribute(name, JSON.stringify(v)); }
    else { target.setAttribute(name, String(v)); }
  });
}

applyAttributes(el, $parameters.Attributes);
if ($parameters.Content) { el.innerHTML = $parameters.Content; }

($parameters.ListenTo || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean)
  .forEach(function (eventName) {
    el.addEventListener(eventName, function (e) {
      var t = e.target || el;
      var value = "";
      if (t.value !== undefined && t.value !== null) { value = String(t.value); }
      else if (t.checked !== undefined) { value = String(t.checked); }
      var detail = "";
      try { detail = e.detail === undefined ? "" : JSON.stringify(e.detail); } catch (err) { detail = ""; }
      $actions.HandleEvent(eventName, value, detail);
    });
  });

host.innerHTML = "";
host.appendChild(el);
