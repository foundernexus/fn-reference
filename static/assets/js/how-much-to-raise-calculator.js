/* How much to raise calculator.
   Client-side only. No tracking, no network, no storage.
   Burn plan over N target months, month m = 1..N:
     flat:   burn_m = start
     linear: burn_m = start + (end - start) x (m - 1) / (N - 1)   (start when N = 1)
     growth: burn_m = start x (1 + g) ^ (m - 1)
   Planned burn = sum of burn_m. For a linear ramp that equals N x (start + end) / 2.
   For monthly growth g it equals start x ((1 + g) ^ N - 1) / g.
   Buffer = buffer months x burn in month N, or buffer % x planned burn.
   Cash needed = planned burn + buffer. Raise needed = max(0, cash needed - cash on hand).
   Round size = raise needed rounded up to the chosen step.
   Dilution = round size / (pre-money + round size), or round size / post-money.
   Runway definition (cash / monthly net burn) follows Kruze Consulting.
   Defaults are a labeled hypothetical. Not legal, tax, or investment advice.
*/
(function () {
  "use strict";

  var DEFAULTS = {
    mode: "linear", start: "100000", end: "150000", growth: "5", flat: "100000",
    months: "18", cash: "0", bufferType: "months", bufferMonths: "3", bufferPct: "15",
    step: "50000", valType: "pre", valuation: "12000000",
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

  // Accepts 100000, 100,000, $100k, 1.5m, 12%.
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
    if (!/^-?\d*\.?\d+$/.test(s)) return NaN;
    var n = Number(s) * mult;
    return Number.isFinite(n) ? n : NaN;
  }

  function fmtMoney(n) {
    if (!Number.isFinite(n)) return "n/a";
    var sign = n < 0 ? "-" : "";
    return sign + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");
  }
  function fmtPct(n) {
    return Number.isFinite(n) ? (n * 100).toFixed(2) + "%" : "n/a";
  }
  function fmtNum(n, d) {
    return Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d == null ? 2 : d }) : "n/a";
  }

  function burnInMonth(inp, m) {
    if (inp.mode === "flat") return inp.start;
    if (inp.mode === "growth") return inp.start * Math.pow(1 + inp.growth / 100, m - 1);
    if (inp.months === 1) return inp.start;
    return inp.start + (inp.end - inp.start) * (m - 1) / (inp.months - 1);
  }

  function compute(inp) {
    var N = inp.months;
    var plan = 0;
    var schedule = [];
    for (var m = 1; m <= N; m++) {
      var b = burnInMonth(inp, m);
      plan += b;
      schedule.push(b);
    }
    var lastBurn = schedule[N - 1];
    var buffer = inp.bufferType === "pct" ? plan * inp.bufferValue / 100 : inp.bufferValue * lastBurn;
    var needed = plan + buffer;
    var raise = Math.max(0, needed - inp.cash);
    var step = inp.step > 0 ? inp.step : 1;
    var round = raise > 0 ? Math.ceil(raise / step - 1e-9) * step : 0;
    var pre = inp.valType === "post" ? inp.valuation - round : inp.valuation;
    var post = inp.valType === "post" ? inp.valuation : inp.valuation + round;
    var dilution = post > 0 ? round / post : NaN;
    var runwayMonths = lastBurn > 0 ? round / lastBurn : NaN;
    return {
      plan: plan, lastBurn: lastBurn, buffer: buffer, needed: needed, raise: raise, round: round,
      pre: pre, post: post, dilution: dilution, schedule: schedule, runwayAtLastBurn: runwayMonths,
      avgBurn: plan / N,
    };
  }

  function mount(root) {
    function textInput(id, value, placeholder) {
      return el("input", {
        type: "text", inputmode: "decimal", id: id, name: id, value: value,
        placeholder: placeholder || "", autocomplete: "off", spellcheck: "false",
      });
    }
    function field(id, label, input, hint) {
      var kids = [el("label", { htmlFor: id }, [label]), input];
      if (hint) kids.push(el("p", { className: "eq-hint" }, [hint]));
      return el("div", { className: "eq-field" }, kids);
    }
    function select(id, options) {
      return el("select", { id: id, name: id }, options.map(function (o) {
        return el("option", { value: o[0] }, [o[1]]);
      }));
    }

    var modeIn = select("hmr-mode", [
      ["linear", "Burn ramps from a start to an end (straight line)"],
      ["flat", "Flat monthly net burn"],
      ["growth", "Burn grows by a % each month"],
    ]);
    var startIn = textInput("hmr-start", DEFAULTS.start, "e.g. 100k");
    var endIn = textInput("hmr-end", DEFAULTS.end, "e.g. 150k");
    var growthIn = textInput("hmr-growth", DEFAULTS.growth, "e.g. 5");
    var flatIn = textInput("hmr-flat", DEFAULTS.flat, "e.g. 100k");
    var monthsIn = textInput("hmr-months", DEFAULTS.months, "e.g. 18");
    var cashIn = textInput("hmr-cash", DEFAULTS.cash, "0 if none");
    var bufferTypeIn = select("hmr-buffer-type", [["months", "Extra months of burn"], ["pct", "Percent of planned burn"]]);
    var bufferMonthsIn = textInput("hmr-buffer-months", DEFAULTS.bufferMonths, "e.g. 3");
    var bufferPctIn = textInput("hmr-buffer-pct", DEFAULTS.bufferPct, "e.g. 15");
    var stepIn = select("hmr-step", [["50000", "Up to the next $50,000"], ["100000", "Up to the next $100,000"], ["250000", "Up to the next $250,000"], ["1", "No rounding"]]);
    var valTypeIn = select("hmr-val-type", [["pre", "Pre-money valuation"], ["post", "Post-money valuation"]]);
    var valuationIn = textInput("hmr-valuation", DEFAULTS.valuation, "e.g. 12m");

    var startField = field("hmr-start", "Net burn in month 1 ($)", startIn, "Average the last 3 to 6 months of net burn to set it (Kruze).");
    var endField = field("hmr-end", "Planned net burn in the last target month ($)", endIn, "Where your hiring and spend plan lands.");
    var growthField = field("hmr-growth", "Monthly burn growth (%)", growthIn, "Compounded each month. Use a negative number if burn falls.");
    var flatField = field("hmr-flat", "Monthly net burn ($)", flatIn, "Held flat for every target month.");
    var bufferMonthsField = field("hmr-buffer-months", "Buffer (months)", bufferMonthsIn, "Priced at the burn in the last target month.");
    var bufferPctField = field("hmr-buffer-pct", "Buffer (% of planned burn)", bufferPctIn);

    var errorEl = el("p", { className: "eq-error", hidden: true, id: "hmr-error" });
    var outEl = el("div", { className: "eq-out", hidden: true, tabindex: "-1", id: "hmr-out" });

    function syncVisibility() {
      var mode = modeIn.value;
      startField.hidden = mode === "flat";
      endField.hidden = mode !== "linear";
      growthField.hidden = mode !== "growth";
      flatField.hidden = mode !== "flat";
      bufferMonthsField.hidden = bufferTypeIn.value !== "months";
      bufferPctField.hidden = bufferTypeIn.value !== "pct";
    }
    modeIn.addEventListener("change", syncVisibility);
    bufferTypeIn.addEventListener("change", syncVisibility);

    function setError(msg) {
      errorEl.hidden = !msg;
      errorEl.textContent = msg || "";
    }
    function card(label, value, tone, id) {
      return el("div", { className: "eq-summary-card" + (tone ? " eq-summary-card--" + tone : "") }, [
        el("dt", null, [label]),
        el("dd", id ? { id: id } : null, [value]),
      ]);
    }
    function row(cells, cls) {
      return el("tr", cls ? { className: cls } : null, cells.map(function (t, i) {
        return el(i === 0 ? "th" : "td", i === 0 ? { scope: "row" } : null, [String(t)]);
      }));
    }
    function table(head, rows) {
      return el("div", { className: "sdc-table" }, [el("table", null, [
        el("thead", null, [el("tr", null, head.map(function (h) { return el("th", { scope: "col" }, [h]); }))]),
        el("tbody", null, rows),
      ])]);
    }

    function readInputs() {
      var mode = modeIn.value;
      var errs = [];
      function num(input, label, opts) {
        opts = opts || {};
        var v = parseNum(input.value);
        if (v == null) {
          if (opts.blankAs != null) return opts.blankAs;
          errs.push(label + " is required.");
          return null;
        }
        if (Number.isNaN(v)) { errs.push(label + " must be a number."); return null; }
        return v;
      }
      var start = mode === "flat" ? num(flatIn, "Monthly net burn") : num(startIn, "Net burn in month 1");
      var end = mode === "linear" ? num(endIn, "Net burn in the last target month") : 0;
      var growth = mode === "growth" ? num(growthIn, "Monthly burn growth") : 0;
      var months = num(monthsIn, "Months of runway target");
      var cash = num(cashIn, "Cash on hand", { blankAs: 0 });
      var bufferValue = bufferTypeIn.value === "pct" ? num(bufferPctIn, "Buffer %", { blankAs: 0 }) : num(bufferMonthsIn, "Buffer months", { blankAs: 0 });
      var valuation = num(valuationIn, "Valuation", { blankAs: 0 });
      if (errs.length) return { error: errs[0] };
      if (start < 0 || end < 0) return { error: "Burn cannot be negative. Enter net burn as a positive number." };
      if (mode === "growth" && growth <= -100) return { error: "Monthly burn growth must be above -100%." };
      if (months < 1 || months > 120 || Math.round(months) !== months) return { error: "Months of runway target must be a whole number from 1 to 120." };
      if (cash < 0) return { error: "Cash on hand cannot be negative." };
      if (bufferValue < 0) return { error: "Buffer cannot be negative." };
      if (valuation < 0) return { error: "Valuation cannot be negative." };
      return {
        mode: mode, start: start, end: end, growth: growth, months: months, cash: cash,
        bufferType: bufferTypeIn.value, bufferValue: bufferValue, step: Number(stepIn.value),
        valType: valTypeIn.value, valuation: valuation,
      };
    }

    function calculate(e, quiet) {
      if (e) e.preventDefault();
      setError("");
      outEl.hidden = true;
      outEl.innerHTML = "";
      var inp = readInputs();
      if (inp.error) return setError(inp.error);
      var r = compute(inp);
      if (inp.valuation > 0 && inp.valType === "post" && r.round >= inp.valuation) {
        return setError("The round size is as large as the post-money valuation. Check the valuation or the plan.");
      }
      var N = inp.months;

      outEl.appendChild(el("dl", { className: "eq-summary" }, [
        card("Round size", fmtMoney(r.round), "good", "hmr-round"),
        card("Dilution from this round", inp.valuation > 0 ? fmtPct(r.dilution) : "Add a valuation", null, "hmr-dilution"),
        card("Cash needed (plan + buffer)", fmtMoney(r.needed), null, "hmr-needed"),
        card("Pre-money / post-money", inp.valuation > 0 ? fmtMoney(r.pre) + " / " + fmtMoney(r.post) : "n/a", null, "hmr-vals"),
      ]));

      var rows = [
        row(["Planned burn over " + N + " month" + (N === 1 ? "" : "s"), fmtMoney(r.plan)]),
        row([inp.bufferType === "pct" ? "Buffer (" + fmtNum(inp.bufferValue) + "% of planned burn)" : "Buffer (" + fmtNum(inp.bufferValue) + " months at " + fmtMoney(r.lastBurn) + ")", fmtMoney(r.buffer)]),
        row(["Cash needed", fmtMoney(r.needed)]),
      ];
      if (inp.cash > 0) rows.push(row(["Cash on hand, subtracted", "-" + fmtMoney(inp.cash)]));
      rows.push(row(["Raise needed", fmtMoney(r.raise)]));
      rows.push(row(["Round size after rounding", fmtMoney(r.round)], "sdc-founders"));
      if (inp.valuation > 0) {
        rows.push(row(["New investors' share", fmtMoney(r.round) + " / " + fmtMoney(r.post) + " = " + fmtPct(r.dilution)]));
      }
      outEl.appendChild(el("h3", { className: "eq-subhead" }, ["From burn plan to round size"]));
      outEl.appendChild(table(["Line", "Amount"], rows));

      var read;
      if (r.round === 0) {
        read = "Your cash on hand covers the plan and the buffer, so this plan needs no new money.";
      } else {
        read = "Raise " + fmtMoney(r.round) + " to fund " + N + " months of this burn plan plus the buffer";
        if (inp.cash > 0) read += ", after the " + fmtMoney(inp.cash) + " you already hold";
        read += ".";
        if (inp.valuation > 0) {
          read += " At a " + fmtMoney(r.pre) + " pre-money, new investors own " + fmtPct(r.dilution) + " of the " + fmtMoney(r.post) + " post-money, before any option pool increase or converting SAFEs.";
        }
        if (Number.isFinite(r.runwayAtLastBurn)) {
          read += " At the last month's burn of " + fmtMoney(r.lastBurn) + ", the round alone equals " + fmtNum(r.runwayAtLastBurn, 1) + " months of runway.";
        }
      }
      outEl.appendChild(el("p", { className: "eq-note", id: "hmr-read" }, [read]));

      // Month table, capped for long plans.
      var show = Math.min(N, 36);
      var cum = 0;
      var mrows = [];
      for (var m = 1; m <= show; m++) {
        cum += r.schedule[m - 1];
        mrows.push(row([String(m), fmtMoney(r.schedule[m - 1]), fmtMoney(cum)]));
      }
      outEl.appendChild(el("h3", { className: "eq-subhead" }, ["Burn by month"]));
      outEl.appendChild(table(["Month", "Planned net burn", "Cumulative"], mrows));
      if (N > show) outEl.appendChild(el("p", { className: "eq-note" }, ["Showing the first " + show + " of " + N + " months. The planned burn total covers all " + N + "."]));

      var planFormula;
      if (inp.mode === "flat") {
        planFormula = "Planned burn = monthly net burn x months = " + fmtMoney(inp.start) + " x " + N + " = " + fmtMoney(r.plan) + ".";
      } else if (inp.mode === "linear") {
        planFormula = "Planned burn = months x (start burn + end burn) / 2 = " + N + " x (" + fmtMoney(inp.start) + " + " + fmtMoney(inp.end) + ") / 2 = " + fmtMoney(r.plan) + ".";
      } else {
        planFormula = "Planned burn = start burn x ((1 + growth) ^ months - 1) / growth = " + fmtMoney(inp.start) + " x ((1 + " + fmtNum(inp.growth) + "%) ^ " + N + " - 1) / " + fmtNum(inp.growth) + "% = " + fmtMoney(r.plan) + ".";
        if (inp.growth === 0) planFormula = "Planned burn = start burn x months = " + fmtMoney(inp.start) + " x " + N + " = " + fmtMoney(r.plan) + ".";
      }
      var bufferFormula = inp.bufferType === "pct"
        ? "Buffer = " + fmtNum(inp.bufferValue) + "% x " + fmtMoney(r.plan) + " = " + fmtMoney(r.buffer) + "."
        : "Buffer = " + fmtNum(inp.bufferValue) + " x last month's burn " + fmtMoney(r.lastBurn) + " = " + fmtMoney(r.buffer) + ".";
      var dilFormula = inp.valuation > 0
        ? (inp.valType === "post"
          ? " Dilution = round size / post-money = " + fmtMoney(r.round) + " / " + fmtMoney(r.post) + " = " + fmtPct(r.dilution) + "."
          : " Dilution = round size / (pre-money + round size) = " + fmtMoney(r.round) + " / (" + fmtMoney(r.pre) + " + " + fmtMoney(r.round) + ") = " + fmtPct(r.dilution) + ".")
        : "";
      outEl.appendChild(el("p", { className: "eq-note sdc-formulas", id: "hmr-formula" }, [
        el("strong", null, ["How this is calculated. "]),
        planFormula + " " + bufferFormula + " Cash needed = planned burn + buffer. Raise needed = cash needed - cash on hand. Round size = raise needed rounded up to your rounding step." + dilFormula,
      ]));
      outEl.appendChild(el("p", { className: "eq-note", id: "hmr-assumptions" }, [
        el("strong", null, ["Assumptions. "]),
        "Net burn is cash out minus cash in (Kruze). The plan starts the month the money lands and ignores interest on cash. A linear ramp moves burn in equal steps from month 1 to the last month. Buffer months are priced at the last month's burn. Rounding goes up, so the round covers the full plan. Dilution counts only this round's new money: it leaves out option pool increases, converting SAFEs or notes, and assumes the valuation you enter treats them the way your term sheet does. Runway targets in published guidance: Kruze says Seed and Series A companies should plan at least 18 months; Carta calls 12 to 18 months a common target and says to plan for at least 24 to 30. Your numbers stay in this browser tab. Not legal or tax advice.",
      ]));
      outEl.hidden = false;
      if (!quiet) outEl.focus();
    }

    function loadDefaults() {
      modeIn.value = DEFAULTS.mode; startIn.value = DEFAULTS.start; endIn.value = DEFAULTS.end;
      growthIn.value = DEFAULTS.growth; flatIn.value = DEFAULTS.flat; monthsIn.value = DEFAULTS.months;
      cashIn.value = DEFAULTS.cash; bufferTypeIn.value = DEFAULTS.bufferType;
      bufferMonthsIn.value = DEFAULTS.bufferMonths; bufferPctIn.value = DEFAULTS.bufferPct;
      stepIn.value = DEFAULTS.step; valTypeIn.value = DEFAULTS.valType; valuationIn.value = DEFAULTS.valuation;
      syncVisibility();
    }

    var form = el("form", { id: "hmr-form", className: "eq-form", novalidate: true }, [
      el("p", { className: "eq-lede" }, [
        "Defaults are a labeled hypothetical: net burn ramps from $100,000 to $150,000 over 18 months, with a 3-month buffer and a $12M pre-money. Change them to your plan.",
      ]),
      el("h3", { className: "eq-subhead" }, ["Your burn plan"]),
      el("div", { className: "eq-fields" }, [
        field("hmr-mode", "How burn changes", modeIn),
        flatField, startField, endField, growthField,
        field("hmr-months", "Months of runway target", monthsIn, "Kruze: at least 18 months at Seed or Series A. Carta: plan for at least 24 to 30."),
        field("hmr-cash", "Cash on hand you will keep using ($, optional)", cashIn, "Subtracted from the cash needed."),
      ]),
      el("h3", { className: "eq-subhead" }, ["Buffer and rounding"]),
      el("div", { className: "eq-fields" }, [
        field("hmr-buffer-type", "Buffer type", bufferTypeIn, "Carta: add a buffer for unexpected costs."),
        bufferMonthsField, bufferPctField,
        field("hmr-step", "Round the raise", stepIn),
      ]),
      el("h3", { className: "eq-subhead" }, ["Valuation and dilution"]),
      el("div", { className: "eq-fields" }, [
        field("hmr-val-type", "Valuation entered as", valTypeIn),
        field("hmr-valuation", "Valuation ($)", valuationIn, "Leave blank to skip dilution."),
      ]),
      errorEl,
      el("div", { className: "eq-actions" }, [
        el("button", { type: "submit", className: "btn btn-primary", id: "hmr-calc" }, ["Calculate"]),
        el("button", { type: "reset", className: "btn btn-secondary" }, ["Reset to example"]),
      ]),
    ]);
    form.addEventListener("submit", calculate);
    form.addEventListener("reset", function (ev) {
      ev.preventDefault();
      loadDefaults();
      calculate(null, true);
    });

    loadDefaults();
    root.appendChild(form);
    root.appendChild(outEl);
    root.__hmrCompute = compute;
    calculate(null, true);
  }

  function boot() {
    var root = document.getElementById("how-much-to-raise-calculator");
    if (root) mount(root);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
