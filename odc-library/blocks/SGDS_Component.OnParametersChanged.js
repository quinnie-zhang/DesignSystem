// SGDS_Component block → OnParametersChanged → JavaScript node.
// JavaScript node inputs (all Text): HostId, Attributes, Content
// Updates the existing element when the screen passes new values (e.g. Disabled becomes true).

var host = document.getElementById($parameters.HostId);
var el = host && host.firstElementChild;
if (!el) { return; }

if ($parameters.Attributes) {
  try {
    var attrs = JSON.parse($parameters.Attributes);
    Object.keys(attrs).forEach(function (name) {
      var v = attrs[name];
      if (v === true) { el.setAttribute(name, ""); }
      else if (v === false || v === null || v === undefined) { el.removeAttribute(name); }
      else if (typeof v === "object") { el.setAttribute(name, JSON.stringify(v)); }
      else { el.setAttribute(name, String(v)); }
    });
  } catch (e) {
    console.warn("SGDS_Component: Attributes is not valid JSON:", $parameters.Attributes);
  }
}

if ($parameters.Content && el.innerHTML !== $parameters.Content) {
  el.innerHTML = $parameters.Content;
}
