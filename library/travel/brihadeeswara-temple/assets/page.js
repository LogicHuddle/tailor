(() => {
  // sun.mjs
  var LAT = 10.7828;
  var LON = 79.1318;
  var AXIS = 19.8;
  var R = Math.PI / 180;
  function sunAt(day2, clock2) {
    const g = 2 * Math.PI / 365 * (day2 - 1 + (clock2 - 12) / 24);
    const eq = 229.18 * (75e-6 + 1868e-6 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    const dec = 6918e-6 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 6758e-6 * Math.cos(2 * g) + 907e-6 * Math.sin(2 * g) - 2697e-6 * Math.cos(3 * g) + 148e-5 * Math.sin(3 * g);
    const ha = ((clock2 * 60 + eq + 4 * LON - 330) / 4 - 180) * R, la = LAT * R;
    const e = -Math.cos(dec) * Math.sin(ha), n = Math.cos(la) * Math.sin(dec) - Math.sin(la) * Math.cos(dec) * Math.cos(ha), u = Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha);
    return { height: Math.asin(u) / R, turn: ((Math.atan2(e, n) / R + AXIS) % 360 + 360) % 360 };
  }
  var TOWER = [[0, 15.1], [5, 13.7], [13, 13.2], [21, 12.6], [25, 11.2], [35, 8.2], [45, 5.6], [50.6, 4.1], [52, 3.6], [55, 4.5], [58.4, 2.3], [59.6, 0.5], [63.4, 0.1]];
  function shadow({ height, turn: turn2 }, tower = TOWER) {
    if (height < 1) return null;
    const k = 1 / Math.tan(height * R), dx = -Math.sin(turn2 * R) * k, dz = Math.cos(turn2 * R) * k, pts = [];
    for (const [h, w] of tower) for (const [a, b] of [[1, 1], [1, -1], [-1, -1], [-1, 1]]) pts.push([a * w + dx * h, b * w + dz * h]);
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (L) => {
      const o = [];
      for (const p of L) {
        while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (p[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (p[0] - o.at(-2)[0]) <= 0) o.pop();
        o.push(p);
      }
      return o.slice(0, -1);
    };
    return [...half(pts), ...half([...pts].reverse())];
  }

  // page.mjs
  var $ = (s, r = document) => r.querySelector(s);
  var $$ = (s, r = document) => [...r.querySelectorAll(s)];
  var clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  var words = (key) => JSON.parse($(`script[data-copy-json="${key}"]`).textContent);
  var TW = words("tour.words");
  var SW = words("shadow.words");
  var VW = words("visit.words");
  var still = matchMedia("(prefers-reduced-motion: reduce)");
  var DAYS = { april: 112, june: 172, december: 355 };
  var clock = (h) => {
    const m = Math.round(h * 60), H = Math.floor(m / 60), M = m % 60;
    return `${(H + 11) % 12 + 1}:${String(M).padStart(2, "0")} ${H < 12 ? "am" : "pm"}`;
  };
  var set = (el, name, v) => {
    if (el && el.getAttribute(name) !== String(v)) el.setAttribute(name, v);
  };
  var text = (el, v) => {
    if (el && el.textContent !== v) el.textContent = v;
  };
  var trace = (pts) => pts ? "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L") + "Z" : "";
  var nav = $("[data-nav]");
  var menu = $("#menu");
  var opener = $(".menu-open");
  var openMenu = (on) => {
    nav.classList.toggle("open", on);
    opener.setAttribute("aria-expanded", String(on));
  };
  opener.addEventListener("click", () => openMenu(!nav.classList.contains("open")));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) openMenu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      openMenu(false);
      opener.focus();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("[data-nav]")) openMenu(false);
  });
  var tour = $('[data-section="tour"]');
  var sun = $("#tour-hour");
  var sunSaid = $("#tour-hour-said");
  var flies = $$("[data-fly]");
  var say = $(".say");
  var back = $(".back");
  var turn = $(".turn");
  var strip = $(".places");
  var mini = { shade: $("#mini-shade"), you: $("#mini-you") };
  var roll = $(".writing i");
  var scene = null;
  var ride = null;
  var place = null;
  var sliding = false;
  var chosen = null;
  var lastShade = -1;
  var open = (h) => h >= 6 && h < 12.5 || h >= 16 && h < 20.5;
  var T = window.Temple = {
    attach(s, r) {
      scene = s;
      ride = r;
    },
    // Every drawn frame: where the camera is and what time it is there.
    view(v, h) {
      set(mini.you, "transform", `translate(${v.x.toFixed(1)} ${v.z.toFixed(1)}) rotate(${v.turn.toFixed(0)})`);
      if (Math.abs(h - lastShade) > 0.03) {
        lastShade = h;
        set(mini.shade, "d", trace(shadow(sunAt(DAYS.april, h))));
        if (!sliding && scene?.asked == null) sun.value = h;
        const t = clock(Math.abs(h - 12.2) < 0.05 ? 12.2 : Math.round(h * 12) / 12);
        text(sunSaid, t);
        set(sun, "aria-valuetext", t);
        sun.style.setProperty("--at", ((h - 6) / 13.5).toFixed(3));
      }
    },
    rode(p) {
      const x = (-p * 420).toFixed(0) + "px";
      if (roll.style.backgroundPositionX !== x) roll.style.backgroundPositionX = x;
    },
    stop() {
      dayCard(false);
    },
    leave() {
      if (place) T.fly(null);
    },
    fly(id) {
      if (!scene || id === place) {
        if (!id || !scene) return;
      }
      place = id;
      scene.fly(id);
      tour.classList.toggle("at-place", !!id);
      back.hidden = turn.hidden = !id;
      for (const b of flies) b.setAttribute("aria-pressed", String(b.dataset.fly === id));
      if (id) {
        const b = flies.find((x) => x.dataset.fly === id), card = $(`#place-${id}`);
        $("h2", say).textContent = $("h3", card).textContent;
        $("p", say).textContent = $("p", card).textContent;
        const at = chosen ?? (b.dataset.hour ? +b.dataset.hour : null);
        scene.setHour(at);
        if (at !== null) sun.value = at;
        b.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" });
        turning(!still.matches);
      } else {
        chosen = null;
        $("h2", say).textContent = "";
        $("p", say).textContent = "";
      }
      say.hidden = !id;
      stops.inert = !!id;
    }
  };
  var stops = $(".stops");
  var turning = (on) => {
    scene?.still(!on);
    turn.setAttribute("aria-pressed", String(!on));
    text($("span", turn), on ? TW.stop : TW.turn);
  };
  for (const b of flies) b.addEventListener("click", () => {
    if (!scene) return;
    if (place === b.dataset.fly) return T.fly(null);
    T.fly(b.dataset.fly);
  });
  back.addEventListener("click", () => {
    const was = place;
    T.fly(null);
    flies.find((b) => b.dataset.fly === was)?.focus({ preventScroll: true });
  });
  var more = $(".more");
  var dayCard = (on) => {
    tour.classList.toggle("hour-open", on);
    more.setAttribute("aria-expanded", String(on));
    text($("span", more), on ? TW.less : TW.more);
  };
  more.addEventListener("click", () => dayCard(!tour.classList.contains("hour-open")));
  turn.addEventListener("click", () => turning(turn.getAttribute("aria-pressed") === "true"));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (place) T.fly(null);
    else if (tour.classList.contains("hour-open")) {
      dayCard(false);
      more.focus();
    }
  });
  var view = $(".view");
  var wheelAt = 0;
  addEventListener("scroll", () => {
    if (place && ride && Math.abs(scrollY - wheelAt) > 60) T.fly(null);
  }, { passive: true });
  for (const b of flies) b.addEventListener("click", () => {
    wheelAt = scrollY;
  });
  var pick = (h, from) => {
    chosen = h;
    if (from !== "visit") visit(h);
    if (from !== "shadow") swing(h, true);
  };
  sun.addEventListener("pointerdown", () => {
    sliding = true;
  });
  for (const n of ["pointerup", "pointercancel", "change"]) addEventListener(n, () => {
    sliding = false;
  });
  sun.addEventListener("input", () => {
    const h = +sun.value;
    scene?.setHour(h);
    pick(h, "tour");
  });
  for (const b of $$("[data-see]")) b.addEventListener("click", (e) => {
    if (!scene || !ride?.live) return;
    e.preventDefault();
    const h = hourNow;
    ride.go(0);
    wheelAt = scrollY;
    setTimeout(() => {
      wheelAt = scrollY;
      chosen = b.dataset.see === "shadow" ? h : null;
      T.fly(b.dataset.see === "shadow" ? "court" : b.dataset.see);
      flies.find((f) => f.dataset.fly === place)?.focus({ preventScroll: true });
    }, 220);
  });
  var big = $("#big-shade");
  var hour = $("#shadow-hour");
  var hourSaid = $("#shadow-hour-said");
  var says = $("#shadow-says");
  var beam = $("#big-sun");
  var days = $$('input[name="day"]');
  var day = "april";
  var hourNow = 16;
  var mine = false;
  function swing(h, touched = false) {
    if (touched) mine = true;
    h = clamp(h, 6, 18.5);
    hourNow = h;
    const s = sunAt(DAYS[day], h), R2 = Math.PI / 180;
    set(big, "d", trace(shadow(s)));
    hour.value = h;
    hour.style.setProperty("--at", ((h - 6) / 12.5).toFixed(3));
    const t = clock(Math.abs(h - 12.2) < 0.05 ? 12.2 : Math.round(h * 12) / 12);
    text(hourSaid, t);
    set(hour, "aria-valuetext", t);
    const r = 78 * Math.cos(Math.max(0, s.height) * R2);
    set(beam, "transform", `translate(${(Math.sin(s.turn * R2) * r).toFixed(1)} ${(-Math.cos(s.turn * R2) * r).toFixed(1)})`);
    const k = 1 / Math.tan(Math.max(0.5, s.height) * R2), dx = Math.abs(Math.sin(s.turn * R2)), dz = Math.abs(Math.cos(s.turn * R2)), past = 63.4 * k - 15.1 / Math.max(dx, dz);
    text(says, s.height < 3 ? SW.low : past < 1 ? SW.none : past > 250 ? SW.long : SW.reach.replace("{n}", Math.round(past)));
  }
  hour.addEventListener("input", () => {
    swing(+hour.value, true);
    pick(+hour.value, "shadow");
  });
  for (const d of days) d.addEventListener("change", () => {
    day = d.value;
    swing(hourNow, true);
  });
  var visitHour = $("#visit-hour");
  var visitSays = $("#visit-says");
  var needle = $(".day-now");
  function visit(h) {
    h = clamp(h, 5, 21);
    visitHour.value = h;
    const t = clock(Math.abs(h - 12.2) < 0.05 ? 12.2 : Math.round(h * 12) / 12);
    visitHour.setAttribute("aria-valuetext", t);
    needle.style.setProperty("--at", ((h - 5) / 16).toFixed(4));
    $(".visit").classList.toggle("shut", !open(h));
    text($("#visit-time"), t);
    text(visitSays, open(h) ? h < 9 ? VW.early : h > 17.5 ? VW.late : h >= 16 ? VW.four : VW.open : h < 6 ? VW.before : h < 16 ? VW.midday : VW.night);
  }
  visitHour.addEventListener("input", () => {
    visit(+visitHour.value);
    pick(+visitHour.value, "visit");
  });
  if (!still.matches) {
    for (const s of $$("[data-move]")) {
      const inner = $(".in", s), kind = s.dataset.move, rows2 = $$(".laid i", s), above = s.previousElementSibling?.querySelector?.(".in");
      let p = -1, was = -1;
      Tailor.add({ read() {
        const r = s.getBoundingClientRect(), H = innerHeight;
        p = r.top > H * 1.1 || r.bottom < -H * 0.2 ? r.top > H ? 0 : 1 : clamp((H - r.top) / (H * 0.62));
      }, write() {
        if (Math.abs(p - was) < 5e-4) return;
        was = p;
        const e = 1 - Math.pow(1 - p, 2.2);
        if (kind === "rise") inner.style.transform = p < 1 ? `translateY(${((1 - e) * 110).toFixed(1)}px)` : "";
        if (kind === "cover") {
          s.style.marginTop = "";
          inner.style.transform = p < 1 ? `translateY(${((1 - e) * 96).toFixed(1)}px)` : "";
          if (above) above.style.transform = p > 0 && p < 1 ? `translateY(${(e * 70).toFixed(1)}px)` : "";
        }
        if (kind === "course") rows2.forEach((row, i) => {
          row.style.transform = `scaleX(${clamp(p * 2.1 - i * 0.2).toFixed(3)})`;
        });
      } });
    }
    for (const img of $$(".stops .pic img, .where img")) {
      let q = -1, was = -1;
      Tailor.add({ read() {
        if (tour.classList.contains("live")) {
          q = -1;
          return;
        }
        const r = img.parentElement.getBoundingClientRect(), H = innerHeight;
        q = r.bottom < 0 || r.top > H ? -1 : clamp((H - r.top) / (H + r.height));
      }, write() {
        if (q < 0 || Math.abs(q - was) < 2e-3) return;
        was = q;
        img.style.transform = `translateY(${((q - 0.5) * 9).toFixed(2)}%) scale(1.1)`;
      } });
    }
    const sec = $('[data-section="shadow"]');
    let sp = -1, sl = -1;
    Tailor.add({ read() {
      const r = sec.getBoundingClientRect(), H = innerHeight;
      sp = r.top > H || r.bottom < 0 ? -1 : clamp((H * 0.9 - r.top) / (H * 0.55 + r.height * 0.5));
    }, write() {
      if (sp < 0 || mine || Math.abs(sp - sl) < 1e-3) return;
      sl = sp;
      swing(7.2 + sp * 9.8);
    } });
    const rows = $$("#courses > *"), older = $$("[data-older]"), fig = $(".sizes");
    let cp = -1, cl = -1;
    Tailor.add({ read() {
      const r = fig.getBoundingClientRect(), H = innerHeight;
      cp = r.top > H * 1.1 ? 0 : r.bottom < 0 ? 1 : clamp((H * 0.92 - r.top) / (H * 0.2 + r.height * 0.72));
    }, write() {
      if (Math.abs(cp - cl) < 8e-4) return;
      cl = cp;
      older.forEach((g, i) => {
        g.style.opacity = clamp(cp * 7 - i * 0.7).toFixed(2);
      });
      rows.forEach((g, i) => {
        const q = clamp(cp * (rows.length + 4) * 1.06 - i - 1.2), e = 1 - Math.pow(1 - q, 3);
        g.style.transform = `translateY(${((1 - e) * -9).toFixed(2)}px)`;
        g.style.opacity = q > 0 ? "1" : ".0";
      });
    } });
    const cells = $$(".dances i"), dance = $(".dances");
    let n = -1, nl = -1;
    Tailor.add({ read() {
      const r = dance.getBoundingClientRect(), H = innerHeight;
      n = Math.round(81 * clamp((H * 0.94 - r.top) / (H * 0.3 + r.height * 0.75)));
    }, write() {
      if (n === nl) return;
      nl = n;
      cells.forEach((c, i) => c.classList.toggle("cut", i < n));
    } });
    const leafs = $$(".leaf"), about = $('[data-section="about"]');
    let gp = -1, gl = -1;
    Tailor.add({ read() {
      const r = about.getBoundingClientRect(), H = innerHeight;
      gp = clamp((H - r.top) / Math.min(H * 0.8, r.height));
    }, write() {
      if (Math.abs(gp - gl) < 1e-3) return;
      gl = gp;
      leafs.forEach((l, i) => {
        l.style.transform = `translateX(${((i ? 1 : -1) * gp * 44).toFixed(1)}px)`;
      });
    } });
  }
  swing(16);
  visit(8);
})();
