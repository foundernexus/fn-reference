/* Investor update template builder.
   Client-side only. No network calls, no cookies, no localStorage. Reload resets to the example.
   Order follows the Warp / YC frame plus cash: TL;DR, KPIs, highlights, lowlights with the fix,
   next month, asks, cash and runway, thank-yous.
   Runway months = cash on hand / monthly net burn (Kruze). Net burn = cash out - cash in.
   KPI change: values typed with % show the change in points; other numbers show % change.
   Example values are a labeled hypothetical. Not legal, tax, or investment advice.
*/
(function () {
  "use strict";

  function prevMonthLabel() {
    var d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - 1);
    return d.toLocaleString("en-US", { month: "long", year: "numeric" });
  }

  var DEFAULTS = {
    company: "Acme AI",
    month: prevMonthLabel(),
    sender: "Jordan, CEO",
    tldr: "ARR up 8.1% to $1.2M. Best month yet.\nSigned our second health system.\nRunway is 15 months. No raise planned before Q3.",
    kpis: [
      ["ARR", "$1,200,000", "$1,110,000"],
      ["New customers", "4", "3"],
      ["Net revenue retention", "112%", "110%"],
      ["Gross margin", "71%", "72%"],
      ["Headcount", "18", "17"],
    ],
    highlights: "Closed Northwind Health ($96K ACV) after a 60-day paid pilot.\nShipped audit logs. Two enterprise deals were waiting on it.\nPriya joined as our first CSM and took over onboarding.",
    lowlights: "Lost Contoso at renewal (price). Fix: annual prepay discount live this month.\nGross margin slipped a point on inference cost. Fix: caching ships in January.",
    priorities: "Convert two health system pilots to paid.\nHire the senior backend engineer.\nShip inference caching.",
    asks: "Intros to VP Finance or CFO at mid-size health systems.\nA fractional CFO you trust for our Series A model.\nCandidates for a senior backend engineer (Rust).",
    cash: "3,600,000",
    burn: "240,000",
    thanks: "Sam at Seed Fund for the Northwind intro.",
    format: "plain",
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "className") node.className = attrs[k];
        else if (k === "htmlFor") node.htmlFor = attrs[k];
        else if (attrs[k] === true) node.setAttribute(k, k);
        else if (attrs[k] !== false && attrs[k] != null) node.setAttribute(k, String(attrs[k]));
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  // Accepts 3600000, 3,600,000, $3.6M, 240k, 112%.
  function parseNum(value) {
    if (value == null) return null;
    var s = String(value).trim().toLowerCase().replace(/[$,%\s]/g, "");
    if (s === "") return null;
    var mult = 1;
    var last = s.charAt(s.length - 1);
    if (last === "k") mult = 1e3;
    else if (last === "m") mult = 1e6;
    else if (last === "b") mult = 1e9;
    if (mult !== 1) s = s.slice(0, -1);
    if (!/^-?\d*\.?\d+$/.test(s)) return null;
    var n = Number(s) * mult;
    return Number.isFinite(n) ? n : null;
  }

  function fmtMoney(n) {
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");
  }

  // Runway months = cash / monthly net burn. Returns {state, months}.
  function runway(cash, burn) {
    if (cash == null || burn == null) return { state: "missing", months: null };
    if (burn <= 0) return { state: "positive", months: null };
    if (cash <= 0) return { state: "out", months: 0 };
    return { state: "ok", months: cash / burn };
  }

  function kpiChange(cur, prev) {
    var c = parseNum(cur);
    var p = parseNum(prev);
    if (c == null || p == null) return "";
    if (String(cur).indexOf("%") !== -1) {
      var pts = c - p;
      return (pts > 0 ? "+" : pts < 0 ? "-" : "") + Math.abs(pts).toFixed(1) + " pts";
    }
    if (p === 0) return "";
    var pct = ((c - p) / Math.abs(p)) * 100;
    return (pct > 0 ? "+" : pct < 0 ? "-" : "") + Math.abs(pct).toFixed(1) + "%";
  }

  function lines(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map(function (s) { return s.replace(/^\s*(?:[-*\u2022]|\d+[.)])\s*/, "").trim(); })
      .filter(function (s) { return s.length > 0; });
  }

  function build(v) {
    var md = v.format === "markdown";
    var out = [];
    var month = v.month.trim() || "this month";
    var company = v.company.trim() || "Our company";
    var r = runway(parseNum(v.cash), parseNum(v.burn));

    function heading(t) {
      out.push("");
      out.push(md ? "**" + t + "**" : t);
    }
    function bullets(items, numbered) {
      items.forEach(function (s, i) { out.push((numbered ? (i + 1) + ". " : "- ") + s); });
    }

    out.push("Subject: " + company + " investor update, " + month);
    out.push("");
    out.push("Hi all,");
    out.push("");
    out.push("Here is our " + month + " update.");

    var tl = lines(v.tldr);
    if (tl.length) { heading("TL;DR"); bullets(tl); }

    var rows = v.kpis.filter(function (k) { return k[0].trim() && k[1].trim(); });
    if (rows.length) {
      heading("KPIs");
      if (md) {
        out.push("| Metric | " + month + " | Last month | Change |");
        out.push("| --- | --- | --- | --- |");
        rows.forEach(function (k) {
          out.push("| " + [k[0].trim(), k[1].trim(), k[2].trim() || "n/a", kpiChange(k[1], k[2]) || "n/a"].join(" | ") + " |");
        });
      } else {
        rows.forEach(function (k) {
          var tail = [];
          if (k[2].trim()) tail.push("last month " + k[2].trim());
          var ch = kpiChange(k[1], k[2]);
          if (ch) tail.push(ch);
          out.push("- " + k[0].trim() + ": " + k[1].trim() + (tail.length ? " (" + tail.join(", ") + ")" : ""));
        });
      }
    }

    var hi = lines(v.highlights);
    if (hi.length) { heading("Highlights"); bullets(hi); }
    var lo = lines(v.lowlights);
    if (lo.length) { heading("Lowlights"); bullets(lo); }
    var pr = lines(v.priorities);
    if (pr.length) { heading("Next month"); bullets(pr); }
    var asks = lines(v.asks);
    if (asks.length) { heading("Asks"); bullets(asks, true); }

    heading("Cash and runway");
    var cash = parseNum(v.cash);
    var burn = parseNum(v.burn);
    if (cash != null) out.push("- Cash on hand: " + fmtMoney(cash));
    if (burn != null) out.push("- Monthly net burn: " + fmtMoney(burn));
    if (r.state === "ok") out.push("- Runway: " + r.months.toFixed(1) + " months (cash / monthly net burn)");
    else if (r.state === "positive") out.push("- Runway: not burning cash at this run-rate (net burn is zero or negative)");
    else if (r.state === "out") out.push("- Runway: 0 months");
    else out.push("- Runway: add cash on hand and monthly net burn");

    var th = lines(v.thanks);
    if (th.length) { heading("Thank you"); bullets(th); }

    out.push("");
    out.push("Thanks,");
    out.push(v.sender.trim() || company);
    return { text: out.join("\n"), runway: r, cash: cash, burn: burn };
  }

  function wordCount(text) {
    var body = text.split("\n").slice(1).join(" ");
    var m = body.match(/[A-Za-z0-9$][^\s|]*/g);
    return m ? m.length : 0;
  }

  function mount(root) {
    function textInput(id, value, placeholder, numeric) {
      return el("input", {
        type: "text", id: id, name: id, value: value, inputmode: numeric ? "decimal" : null,
        placeholder: placeholder || "", autocomplete: "off",
      });
    }
    function area(id, value, rows) {
      var t = el("textarea", { id: id, name: id, rows: String(rows || 3), className: "iu-area", spellcheck: "true" });
      t.value = value;
      return t;
    }
    function field(id, label, input, hint) {
      var kids = [el("label", { htmlFor: id }, [label]), input];
      if (hint) kids.push(el("p", { className: "eq-hint" }, [hint]));
      return el("div", { className: "eq-field" }, kids);
    }

    var f = {
      company: textInput("iu-company", DEFAULTS.company, "Company name"),
      month: textInput("iu-month", DEFAULTS.month, "e.g. November 2026"),
      sender: textInput("iu-sender", DEFAULTS.sender, "Your name"),
      tldr: area("iu-tldr", DEFAULTS.tldr, 3),
      highlights: area("iu-highlights", DEFAULTS.highlights, 3),
      lowlights: area("iu-lowlights", DEFAULTS.lowlights, 3),
      priorities: area("iu-priorities", DEFAULTS.priorities, 3),
      asks: area("iu-asks", DEFAULTS.asks, 3),
      cash: textInput("iu-cash", DEFAULTS.cash, "e.g. 3.6m", true),
      burn: textInput("iu-burn", DEFAULTS.burn, "e.g. 240k", true),
      thanks: area("iu-thanks", DEFAULTS.thanks, 2),
    };
    var fmt = el("select", { id: "iu-format", name: "iu-format" }, [
      el("option", { value: "plain" }, ["Plain text (paste into email)"]),
      el("option", { value: "markdown" }, ["Markdown (Notion, Slack, Docs)"]),
    ]);
    fmt.value = DEFAULTS.format;

    var kpiInputs = DEFAULTS.kpis.map(function (k, i) {
      return [
        textInput("iu-kpi-" + i + "-name", k[0], "Metric"),
        textInput("iu-kpi-" + i + "-cur", k[1], "This month"),
        textInput("iu-kpi-" + i + "-prev", k[2], "Last month"),
      ];
    });
    var kpiRows = kpiInputs.map(function (row, i) {
      return el("div", { className: "iu-kpi" }, [
        el("div", { className: "iu-kpi-cell" }, [el("label", { htmlFor: row[0].id }, ["Metric " + (i + 1)]), row[0]]),
        el("div", { className: "iu-kpi-cell" }, [el("label", { htmlFor: row[1].id }, ["This month"]), row[1]]),
        el("div", { className: "iu-kpi-cell" }, [el("label", { htmlFor: row[2].id }, ["Last month"]), row[2]]),
      ]);
    });

    var runwayVal = el("dd", { id: "iu-runway" }, ["n/a"]);
    var burnVal = el("dd", { id: "iu-burn-out" }, ["n/a"]);
    var output = el("textarea", { id: "iu-output", className: "iu-area iu-output", rows: "18", readonly: true, "aria-label": "Your investor update" });
    var status = el("p", { className: "eq-note", id: "iu-status", "aria-live": "polite" }, [""]);
    var words = el("p", { className: "eq-note", id: "iu-words" }, [""]);
    var copyBtn = el("button", { type: "button", className: "btn btn-primary", id: "iu-copy" }, ["Copy update"]);

    function values() {
      return {
        company: f.company.value, month: f.month.value, sender: f.sender.value,
        tldr: f.tldr.value, highlights: f.highlights.value, lowlights: f.lowlights.value,
        priorities: f.priorities.value, asks: f.asks.value, cash: f.cash.value, burn: f.burn.value, thanks: f.thanks.value,
        format: fmt.value,
        kpis: kpiInputs.map(function (r) { return [r[0].value, r[1].value, r[2].value]; }),
      };
    }

    function render() {
      var res = build(values());
      output.value = res.text;
      var r = res.runway;
      runwayVal.textContent =
        r.state === "ok" ? r.months.toFixed(1) + " months" :
        r.state === "positive" ? "Not burning cash" :
        r.state === "out" ? "0 months" : "Add cash and burn";
      burnVal.textContent = res.burn != null ? fmtMoney(res.burn) + " a month" : "n/a";
      var n = wordCount(res.text);
      words.textContent = "About " + n + " words. Warp: most strong updates run 200 to 400 words plus a metrics table.";
      status.textContent = "";
    }

    function copy() {
      var text = output.value;
      function done(ok) {
        status.textContent = ok ? "Copied. Paste it into your email." : "Copy failed. Select the text above and copy it by hand.";
      }
      function fallback() {
        output.focus();
        output.select();
        output.setSelectionRange(0, text.length);
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        done(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } else {
        fallback();
      }
    }
    copyBtn.addEventListener("click", copy);

    var form = el("form", { id: "iu-form", className: "eq-form", novalidate: true }, [
      el("p", { className: "eq-lede" }, [
        "The example is a made-up seed company. Type over it. The update rebuilds as you type. Nothing you enter leaves this tab, and the page saves nothing, so a reload resets it.",
      ]),
      el("h3", { className: "eq-subhead" }, ["The basics"]),
      el("div", { className: "eq-fields" }, [
        field("iu-company", "Company", f.company),
        field("iu-month", "Month covered", f.month),
        field("iu-sender", "Sign-off", f.sender, "Warp: the CEO sends it."),
        field("iu-format", "Output format", fmt),
      ]),
      field("iu-tldr", "TL;DR (one line each)", f.tldr, "Two or three lines. Some investors read only this."),
      el("h3", { className: "eq-subhead" }, ["KPIs (same ones every month)"]),
      el("div", { className: "iu-kpis" }, kpiRows),
      el("p", { className: "eq-hint", style: "margin:0 0 20px" }, [
        "Type a % sign and the change shows in points. Other numbers show the % change. Leave a metric blank to drop it.",
      ]),
      el("h3", { className: "eq-subhead" }, ["The month"]),
      field("iu-highlights", "Highlights (one per line)", f.highlights),
      field("iu-lowlights", "Lowlights, with the fix (one per line)", f.lowlights, "Visible: lowlights are the least used block. Write them anyway."),
      field("iu-priorities", "Next month's priorities (one per line)", f.priorities),
      field("iu-asks", "Asks (one per line, be specific)", f.asks, "Name the person, role, or company you want."),
      el("h3", { className: "eq-subhead" }, ["Cash and runway"]),
      el("div", { className: "eq-fields" }, [
        field("iu-cash", "Cash on hand ($)", f.cash),
        field("iu-burn", "Monthly net burn ($)", f.burn, "Cash out minus cash in. Average the last 3 to 6 months (Kruze)."),
      ]),
      field("iu-thanks", "Thank-yous (optional, one per line)", f.thanks),
      el("div", { className: "eq-actions" }, [
        el("button", { type: "reset", className: "btn btn-secondary", id: "iu-reset" }, ["Reset to example"]),
      ]),
    ]);
    form.addEventListener("input", render);
    form.addEventListener("change", render);
    form.addEventListener("submit", function (ev) { ev.preventDefault(); render(); });
    form.addEventListener("reset", function (ev) {
      ev.preventDefault();
      ["company", "month", "sender", "tldr", "highlights", "lowlights", "priorities", "asks", "cash", "burn", "thanks"].forEach(function (k) {
        f[k].value = DEFAULTS[k];
      });
      kpiInputs.forEach(function (r, i) {
        r[0].value = DEFAULTS.kpis[i][0]; r[1].value = DEFAULTS.kpis[i][1]; r[2].value = DEFAULTS.kpis[i][2];
      });
      fmt.value = DEFAULTS.format;
      render();
    });

    var outEl = el("div", { className: "eq-out", id: "iu-out" }, [
      el("h3", { className: "eq-subhead", style: "margin-top:0" }, ["Your update"]),
      el("dl", { className: "eq-summary" }, [
        el("div", { className: "eq-summary-card eq-summary-card--good" }, [el("dt", null, ["Runway"]), runwayVal]),
        el("div", { className: "eq-summary-card" }, [el("dt", null, ["Monthly net burn"]), burnVal]),
      ]),
      el("p", { className: "eq-note sdc-formulas", id: "iu-formula" }, [
        el("strong", null, ["Formula. "]),
        "Runway months = cash on hand ÷ monthly net burn. Net burn = cash out − cash in. Zero or negative net burn means you are not burning cash at this run-rate.",
      ]),
      output,
      el("div", { className: "eq-actions", style: "margin-top:12px" }, [copyBtn]),
      status,
      words,
    ]);

    root.appendChild(form);
    root.appendChild(outEl);
    root.__iuBuild = build;
    root.__iuRunway = runway;
    render();
  }

  function boot() {
    var root = document.getElementById("investor-update-template");
    if (root) mount(root);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
