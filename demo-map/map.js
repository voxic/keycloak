(function () {
  var graph = window.DEMO_GRAPH || { nodes: [] };
  var byId = {};
  graph.nodes.forEach(function (n) { byId[n.id] = n; });

  function renderDetail(node) {
    var el = document.getElementById("detail");
    if (!el) return;
    if (!node) {
      el.innerHTML = '<p class="empty">Click a node to see the checkout path it cites.</p>';
      return;
    }
    var req = node.requirement
      ? '<span class="tag ' + reqClass(node.requirement) + '">' + escapeHtml(node.requirement) + "</span>"
      : "";
    var pri = node.priority != null ? " priority " + node.priority : "";
    var factory = node.factory
      ? "<dt>Factory</dt><dd class=\"path\">" + escapeHtml(node.factory) + "</dd>"
      : "";
    var notes = node.notes ? "<dt>Notes</dt><dd>" + escapeHtml(node.notes) + "</dd>" : "";
    el.innerHTML =
      "<h3>" + escapeHtml(node.title) + "</h3>" +
      "<p>" + req + pri + "</p>" +
      "<dl>" +
      "<dt>Kind</dt><dd>" + escapeHtml(node.kind || "") + "</dd>" +
      "<dt>Cited path</dt><dd class=\"path\">" + escapeHtml(node.path || "") + "</dd>" +
      factory + notes +
      "</dl>";
  }

  function reqClass(req) {
    if (req === "REQUIRED") return "req";
    if (req === "ALTERNATIVE") return "alt";
    if (req === "CONDITIONAL") return "cond";
    if (req === "DISABLED") return "dis";
    return "";
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function activate(id) {
    document.querySelectorAll(".node.active").forEach(function (n) {
      n.classList.remove("active");
    });
    var hit = document.querySelector('.node[data-id="' + id + '"]');
    if (hit) hit.classList.add("active");
    renderDetail(byId[id]);
  }

  document.querySelectorAll(".node[data-id]").forEach(function (nodeEl) {
    nodeEl.addEventListener("click", function () {
      activate(nodeEl.getAttribute("data-id"));
    });
    nodeEl.setAttribute("tabindex", "0");
    nodeEl.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        activate(nodeEl.getAttribute("data-id"));
      }
    });
  });

  if (document.getElementById("detail")) renderDetail(null);
})();
