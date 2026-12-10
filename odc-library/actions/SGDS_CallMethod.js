// Client action SGDS_CallMethod (Public = Yes) → JavaScript node.
// JavaScript node inputs (Text): ElementId, Method
// Calls a method on an SGDS element, e.g. ElementId "confirm-modal", Method "show".
// Common methods: sgds-modal / sgds-drawer: show, hide.  sgds-toast: showToast, hideToast.
var el = document.getElementById($parameters.ElementId);
if (!el) { console.warn("SGDS_CallMethod: no element with id", $parameters.ElementId); return; }
if (typeof el[$parameters.Method] !== "function") {
  console.warn("SGDS_CallMethod:", $parameters.Method, "is not a method of", el.localName);
  return;
}
el[$parameters.Method]();
