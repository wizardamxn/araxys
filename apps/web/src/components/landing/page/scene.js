// The landing page's scroll animation. Every frame is worked out from the scroll
// position alone, so scrolling back plays it in reverse.
// `root` is the shadow root holding page.html; the returned function cleans up.
export function startScene(root) {
  const stop = new AbortController(),
    signal = stop.signal;
  const $ = (i) => root.getElementById(i),
    NAME = { S: "Sam", P: "Priya", T: "Tom", L: "Lena" };
  const DOC =
    '<svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/></svg>';
  const av = (k) => `<i class="av ${k}">${k == "D" ? DOC : k}</i>`;
  // The hallway. z = how long ago. Cards hang on both walls; the camera travels down the middle.
  const msg = (k, t, txt) =>
    `<div class="m">${av(k)}<div><b>${NAME[k]}</b><time>${t}</time><p>${txt}</p></div></div>`;
  const LOCK0 =
    '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
  // [side, row, z, html, on phones too]
  const HALL = [
    [1, 0, -150, msg("T", "9:04", "yes, same one as last week"), 1],
    [-1, 1, -250, msg("L", "9:02", "is the staging link still up?")],
    [1, 1, -420, msg("L", "9:40", "can someone check the empty state?"), 1],
    [-1, 0, -480, msg("P", "8:51", "morning all"), 1],
    [
      1,
      0,
      -760,
      msg("P", "9:11", "two subject lines in the doc, pick one please"),
    ],
    [-1, 1, -800, msg("T", "9:47", "thanks, looks right now"), 1],
    [
      1,
      1,
      -1040,
      '<div class="shut">' +
        LOCK0 +
        "<b>founders</b><p>Private channel. Never searched for answers.</p></div>",
      1,
    ],
    [-1, 0, -1120, msg("L", "9:16", "the short one")],
    [1, 0, -1420, msg("S", "4:31", "on it"), 1],
    [
      -1,
      1,
      -1440,
      '<div class="file"><em>PDF</em><div><b>interviews.pdf</b><p>uploaded by Lena</p></div></div>',
      1,
    ],
    [-1, 0, -1760, msg("T", "2:55", "support knows about the new date"), 1],
    [1, 1, -1800, msg("P", "5:07", "which photo are we using?")],
    [-1, 1, -2080, msg("L", "1:50", "lunch in ten?")],
    [1, 0, -2120, msg("L", "3:58", "do we need a banner?"), 1],
    [-1, 0, -2420, msg("S", "4:00", "no banner"), 1],
    [1, 1, -2440, msg("P", "9:12", "is the sign-up form ok?"), 1],
    [-1, 1, -2980, msg("L", "9:16", "same here, six seconds"), 1],
    [1, 0, -3060, msg("P", "9:22", "much better, thank you")],
    [-1, 0, -3320, msg("P", "9:44", "screenshots are in the folder")],
    [1, 1, -3400, msg("S", "11:20", "who has the logo?"), 1],
    [-1, 1, -3700, msg("T", "11:21", "it’s in the files"), 1],
    [1, 0, -3760, msg("L", "2:14", "names on a list, please")],
    [-1, 0, -4080, msg("S", "10:02", "let’s try a beta"), 1],
    [1, 1, -4120, msg("P", "10:03", "small one"), 1],
    [-1, 1, -4860, msg("T", "10:05", "I’m in"), 1],
    [1, 0, -4900, msg("L", "10:06", "me too")],
    [-1, 0, -5300, msg("P", "9:30", "hello?")],
    [1, 1, -5400, msg("S", "9:31", "hi! this works"), 1],
  ];
  const card = (a) => ({
    side: a[0],
    row: a[1],
    z: a[2],
    html: a[3],
    ph: a[4],
    e: document.createElement("div"),
  });
  HALL.forEach((a, i) => (HALL[i] = card(a)));
  const CAPS = [...root.querySelectorAll(".cap")],
    CAM = $("cam");
  CAM.innerHTML =
    '<div class="floor"></div>' +
    [
      ["Today", -420],
      ["Yesterday", -1650],
      ["Last week", -2750],
      ["March", -4350],
    ]
      .map((d) => `<div class="day" data-z="${d[1]}">${d[0]}</div>`)
      .join("");
  const FLOOR = CAM.firstChild,
    DAYS = [...CAM.querySelectorAll(".day")];
  const hang = (c) => {
    c.e.className = "card" + (c.ph ? "" : " deskonly");
    c.e.innerHTML = c.html;
    CAM.append(c.e);
    c.in = c.e.firstChild;
    const col = c.html.includes('"shut"')
      ? "#0d3a2a"
      : c.html.includes("sheet3")
        ? "#b9cdc4"
        : "#0b9a6b";
    c.e.style.setProperty(
      "--edge",
      Array.from(
        { length: 7 },
        (_, i) =>
          `${-c.side * (i + 1) * 1.6}px ${(c.row ? -1 : 1) * (i + 1) * 0.5}px 0 ${col}`,
      ).join(),
    );
  };
  HALL.forEach(hang);
  // Pieces: thick blocks, green on one side and yellow on the other. home = side, row, z
  const HITS = [
    {
      s: "a",
      k: 1,
      p: "S",
      src: "#launch",
      t: "9:26",
      txt: "It opens Thursday the 14th",
      side: -1,
      row: 1,
      z: -1000,
    },
    {
      s: "a",
      k: 2,
      p: "D",
      src: "Beta plan, a doc",
      txt: "for the first 200 people",
      side: 1,
      row: 0,
      z: -1700,
    },
    {
      s: "a",
      k: 3,
      p: "P",
      src: "#marketing",
      t: "9:28",
      txt: "I’ll send the invite at ten",
      side: -1,
      row: 0,
      z: -1450,
    },
    {
      s: "b",
      k: 1,
      p: "S",
      src: "#bugs",
      t: "9:15",
      txt: "the form is slow on my phone",
      side: -1,
      row: 0,
      z: -2700,
    },
    {
      s: "b",
      k: 2,
      p: "T",
      src: "#bugs",
      t: "9:20",
      txt: "it was the photo, I shrunk it",
      side: 1,
      row: 1,
      z: -2780,
    },
    {
      s: "b",
      k: 3,
      p: "D",
      src: "Beta plan, a doc",
      txt: "test every form on a phone",
      side: 1,
      row: 0,
      z: -4450,
    },
  ];
  const slab = (n, step) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<u style="transform:translateZ(${(i - (n - 1) / 2) * step}px)"></u>`,
    ).join("");
  for (const h of HITS) {
    h.e = document.createElement("div");
    h.e.className = "pc";
    h.e.innerHTML =
      slab(9, 4) +
      `<div class="face found" style="transform:translateZ(17px)">${av(h.p)}<div><small>${h.src}</small><p>${h.txt}</p></div><sup>${h.k}</sup></div><div class="rear${h.p == "D" ? " sheet2" : ""}" style="transform:rotateY(180deg) translateZ(17px)">${av(h.p)}<span>${h.txt}</span></div>`;
    h.v = document.createElement("div");
    h.v.className = "hvw";
    h.v.innerHTML = '<div class="hln"><div class="hsw"></div></div>';
    h.v.querySelector(".hsw").append(h.e);
    $("world").insertBefore(h.v, $("askv"));
    // while it waits on the wall it is an ordinary card of the hallway
    HALL.push(
      (h.c = card([
        h.side,
        h.row,
        h.z,
        h.p == "D"
          ? `<div class="m sheet3">${av("D")}<div><b>Beta plan</b><p>${h.txt}</p></div></div>`
          : msg(h.p, h.t, h.txt),
        1,
      ])),
    );
    h.c.hit = h;
    hang(h.c);
  }
  $("askb").insertAdjacentHTML("afterbegin", slab(8, 4));
  $("ask").style.transform = "translateZ(15px)";
  const Q = ["When does the beta open?", "What happened with the slow form?"];
  const clamp = (v) => Math.min(1, Math.max(0, v)),
    seg = (p, a, b) => clamp((p - a) / (b - a)),
    ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    mix = (a, b, t) => a + (b - a) * t;
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  let L = {};
  let mx = 0,
    my = 0,
    lx = 0,
    ly = 0,
    leaning = 0;
  function fit() {
    const vw = $("stage").clientWidth,
      vh = $("stage").clientHeight,
      m = innerWidth <= 820;
    const s = m
      ? Math.min(vw / 390, vh / 667)
      : Math.min(vw / 1440, (vh - 40) / 840);
    L = {
      m,
      s,
      vw,
      vh,
      per: m ? 760 : 1150,
      wx: m ? 205 : 600,
      rows: m ? [-130, 110] : [-255, 75],
      yaw: m ? 58 : 52,
      fy: m ? 235 : 320,
      ph: m ? 62 : 92,
      ask: m ? -175 : -200,
      gap: m ? 7 : 10,
      cw: m ? 230 : 330,
    };
    L.cta = $("navcta").offsetWidth + (m ? 18 : 26);
    const st = $("stage").style;
    st.setProperty("--s", s);
    st.setProperty("--ox", (m ? (vw - 390 * s) / 2 : 0) + "px");
    for (const [k, v] of Object.entries({
      per: L.per,
      pw: m ? 326 : 530,
      ph: L.ph,
      pr: m ? 18 : 24,
      aw: m ? 346 : 600,
      ah: m ? 58 : 76,
      ar: m ? 18 : 24,
    }))
      $("world").style.setProperty("--" + k, v + "px");
    for (const c of HALL) {
      c.e.style.setProperty("--w", L.cw + "px");
      c.x = c.side * L.wx;
      c.y =
        L.rows[c.row] +
        ((Math.round(-c.z / 7) % 3) - 1) * (m ? 34 : 62) * (c.row ? 0.45 : 1);
      c.e.style.transform = `translate3d(${c.x}px,${c.y}px,${c.z}px) rotateY(${-c.side * L.yaw}deg)`;
    }
    FLOOR.style.transform = `translate3d(0,${L.fy}px,-3000px) rotateX(90deg) scale(${m ? 4.4 : 9},5.2)`;
    for (const d of DAYS)
      d.style.transform = `translate3d(0,${L.fy - 2}px,${d.dataset.z}px) rotateX(90deg) scale(${m ? 0.42 : 0.8},${m ? 1.5 : 2})`;
    fitMore();
    render();
  }
  function render() {
    const act = $("act");
    const p = still.matches
      ? 0
      : clamp(
          (scrollY - act.offsetTop) /
            (act.offsetHeight - $("stage").clientHeight),
        );
    const out = ease(seg(p, 0.03, 0.12)),
      m = L.m,
      face = ease(seg(p, 0.03, 0.2));
    $("copy").style.opacity = 1 - out;
    $("copy").style.transform = `translateX(${-60 * out}px)`;
    $("copy").style.visibility = out == 1 ? "hidden" : "visible";
    const n = $("navcta"),
      nv = still.matches ? +(scrollY > L.vh * 0.6) : out;
    n.style.opacity = seg(nv, 0.5, 1);
    n.style.visibility = nv == 0 ? "hidden" : "visible";
    $("signin").style.transform =
      `translateX(${(1 - seg(nv, 0, 0.5)) * L.cta}px)`;
    const vx = m ? L.vw / 2 : mix(0.7, 0.5, face) * L.vw,
      vy = m
        ? mix(
            60 + (L.vh - 60) / 2 + 165 * L.s * 1,
            60 + (L.vh - 60) * 0.5,
            face,
          )
        : 36 + L.vh / 2;
    $("world").style.transform = `translate(${vx}px,${vy}px) scale(${L.s})`;
    // camera: down the hallway to March, then all the way back with the answer
    const smooth = (t) => t * t * (3 - 2 * t),
      far = -3750,
      cz = far * smooth(seg(p, 0.3, 0.68)) * (1 - smooth(seg(p, 0.73, 0.9))),
      bye = 1 - seg(p, 0.965, 1);
    for (const h of HITS) {
      const i = h.k - 1;
      h.t =
        h.s == "a"
          ? 1 - ease(seg(p, 0.04 + (2 - i) * 0.025, 0.15 + (2 - i) * 0.025))
          : p >= 0.68
            ? 1
            : ease(seg(h.z - cz, -1500, -620));
    }
    CAM.style.transform = `translateZ(${-cz}px)`;
    const limX = -(vx - 0.4 * L.vw) / L.s,
      limY = -(vy / L.s - (60 / L.s + 305));
    const fog = (z) => seg(z, -3000, -900) * 0.88 + 0.12 * seg(z, -4200, -3000);
    for (const c of HALL) {
      const z = c.z - cz,
        k = L.per / (L.per - z);
      let o = z > L.per * 0.62 || (c.hit && c.hit.t > 0) ? 0 : fog(z) * bye;
      if (o && face < 1) {
        const near = m
          ? seg((c.y - 60) * k, limY, limY + 30)
          : seg((c.x - L.cw / 2) * k, limX, limX + 90);
        o *= c.side < 0 || m ? mix(near, 1, face) : 1;
      }
      c.e.style.opacity = o;
      c.e.style.visibility = o < 0.01 ? "hidden" : "visible";
    }
    for (const d of DAYS) {
      d.style.opacity = seg(d.dataset.z - cz, -3400, -700) * bye;
    }
    FLOOR.style.opacity = bye;
    // the question: first one is erased, second one is typed
    const del = 1 - seg(p, 0.08, 0.15),
      typ = seg(p, 0.2, 0.29);
    const txt =
      typ > 0
        ? Q[1].slice(0, Math.round(typ * Q[1].length))
        : Q[0].slice(0, Math.round(del * Q[0].length));
    const q = $("q");
    if (q.dataset.v !== txt) {
      q.dataset.v = txt;
      q.textContent = txt;
      if (!Q.includes(txt)) q.append(document.createElement("i"));
    }
    root.querySelector(".ph").style.opacity = txt ? 0 : 1;
    // question and answer hang together in front of you, turned a little; docked pieces follow that turn
    const end = ease(seg(p, 0.76, 0.92)),
      ya = mix(mix(m ? -13 : -25, m ? -4 : -7, face), m ? -9 : -16, end),
      xa = mix(mix(m ? 5 : 7, m ? 6 : 7, face), 6, end),
      R = Math.PI / 180;
    const at = (y) => {
      const z = y * Math.sin(xa * R);
      return [z * Math.sin(ya * R), y * Math.cos(xa * R), z * Math.cos(ya * R)];
    };
    const put = (e, y, f = "") => {
      const [a, b, c] = at(y);
      e.style.transform = `translate3d(${a}px,${b}px,${c}px) rotateY(${ya}deg) rotateX(${xa}deg)${f}`;
    };
    put($("askb"), L.ask);
    const ah = m ? 58 : 76,
      first = L.ask + ah / 2 + L.gap + 4 + L.ph / 2;
    for (const h of HITS) {
      const i = h.k - 1,
        rel = h.z - cz,
        t = h.t;
      const d = at(first + i * (L.ph + L.gap)),
        hx = h.side * L.wx,
        hy = h.c.y,
        arc = Math.sin(Math.PI * t),
        dir = h.side;
      const hs = (L.cw / (m ? 326 : 530)) * 1.12;
      h.e.style.transform = `translate3d(${mix(hx, d[0], t)}px,${mix(hy, d[1], t) - arc * 50}px,${mix(rel, d[2], t) + arc * 160}px) rotateY(${mix(-h.side * L.yaw + dir * 180, ya, t)}deg) rotateX(${mix(0, xa, t) + arc * 22}deg) scale(${mix(hs, 1, t)})`;
      h.e.style.visibility = t > 0 ? "visible" : "hidden";
      h.v.style.zIndex = t > 0.9 ? 3 : 2;
      h.e.style.setProperty(
        "--e",
        t > 0.35 ? "#cfae12" : h.p == "D" ? "#b9cdc4" : "#07563a",
      );
    }
    CAPS.forEach((e, i) => {
      const [a, b] = [
          [0.12, 0.27],
          [0.29, 0.44],
          [0.46, 0.7],
          [0.74, 2],
        ][i],
        o = Math.min(seg(p, a, a + 0.025), 1 - seg(p, b - 0.02, b));
      e.style.opacity = o;
      e.style.visibility = o ? "visible" : "hidden";
      e.style.transform = `translateY(${(1 - seg(p, a, a + 0.025)) * 24}px)`;
    });
    const ft = $("foot"),
      fv = still.matches
        ? 1
        : clamp(
            (innerHeight - ft.getBoundingClientRect().top) /
              Math.min(ft.offsetHeight, innerHeight),
          );
    const fh = ft.offsetHeight;
    for (const e of FL)
      e.style.transform = `translate(${lx * e.dataset.m}px,${(1 - fv) * e.dataset.f * fh + ly * e.dataset.m * 0.5}px)`;
    $("fword").style.transform =
      `translate(${lx * -6}px,${(1 - fv) * -0.06 * fh + ly * -4}px)`;
    [...$("fword").children].forEach((e, i) => {
      const t = ease(seg(fv, 0.3 + i * 0.06, 0.68 + i * 0.06));
      e.style.transform = `translateY(${(1 - t) * 22}%) rotateX(${(1 - t) * -86}deg)`;
      e.style.opacity = seg(t, 0, 0.2);
    });
    render8();
    render2();
    render3();
    render4();
    render5();
    render6();
    renderBg();
  }

  // ---- Acts 2 and 3 share one layout: copy on the left (top on phones), a panel beside it.
  const PX = 780,
    el = (w, cls, html, d, m, z = "") => {
      const e = document.createElement("div");
      e.className = cls;
      e.innerHTML = html;
      e.style.cssText = `--x:${d[0]}px;--y:${d[1]}px;--w:${d[2] || 0}px;--h:${d[3] || 0}px;--mx:${m[0]}px;--my:${m[1]}px;--mw:${m[2] || 0}px;--mh:${m[3] || 0}px;${z}`;
      w.append(e);
      return e;
    };
  const who = (k, t, txt) =>
    `${av(k)}<div><b>${NAME[k]}</b><time>${t}</time><p>${txt}</p></div>`;
  const W2 = root.querySelector("#act2 .world"),
    W3 = root.querySelector("#act3 .world");
  const box = [
    [PX, 60, 600, 660],
    [14, 190, 362, 404],
  ];
  // act 2: all three pieces go home
  const p2 = el(W2, "panel", "", [560, 50, 440, 650], [14, 184, 362, 318]),
    l2 = el(W2, "lab", "# bugs", [582, 74], [30, 193]);
  const q2 = el(
    W2,
    "panel sheet",
    "",
    [1020, 130, 390, 470],
    [14, 510, 362, 100],
  );
  const t2 = [
    el(W2, "lab dk2 t", "Beta plan", [1046, 154], [30, 517]),
    el(
      W2,
      "lab f deskonly",
      "Ten teams who use it for real work.",
      [1046, 216],
      [0, 0],
    ),
    el(
      W2,
      "lab f deskonly",
      "One question a week, by email.",
      [1046, 384],
      [0, 0],
    ),
    el(W2, "lab f deskonly", "No second wave.", [1046, 428], [0, 0]),
  ];
  const c2 = [
    ["P", "9:12", "is the sign-up form ok?", 0],
    ["L", "9:16", "same here, six seconds", 2],
    ["P", "9:22", "much better, thank you", 4],
  ].map((m) => {
    const e = el(
      W2,
      "row",
      `<div class="face chat">${who(m[0], m[1], m[2])}</div>`,
      [580, 124 + m[3] * 112],
      [32, 222 + m[3] * 55],
    );
    e.i = m[3];
    return e;
  });
  const G2 = [
    [
      "S",
      "#bugs",
      "the form is slow on my phone",
      [580, 239, 0.755],
      [48, 276, 0.9],
    ],
    [
      "T",
      "#bugs",
      "it was the photo, I shrunk it",
      [580, 463, 0.755],
      [48, 386, 0.9],
    ],
    [
      "D",
      "Beta plan, a doc",
      "test every form on a phone",
      [1036, 280, 0.675],
      [52, 545, 0.88],
    ],
  ].map((g, i) => {
    const e = document.createElement("div");
    e.className = "hit k" + (i + 1);
    e.innerHTML = `<div class="face found">${av(g[0])}<div><small>${g[1]}</small><p>${g[2]}</p></div><sup>${i + 1}</sup><span class="ring"></span></div>`;
    W2.append(e);
    return {
      e,
      f: e.firstChild,
      ring: e.querySelector(".ring"),
      d: g[3],
      m: g[4],
    };
  });
  // what it is: three blocks swing in and stand side by side
  const PARTS = [...root.querySelectorAll(".part")];
  PARTS.forEach((e, i) =>
    e.style.setProperty(
      "--edge",
      Array.from(
        { length: 9 },
        (_, k) =>
          `${(1 - i) * (k + 1) * 0.7}px ${(k + 1) * 1.2}px 0 ${i == 2 ? "#cfae12" : "#bcd3df"}`,
      ).join() + ",0 40px 40px #0a3a5a30",
    ),
  );
  // first the usual pile of apps: [name, what is in it, desktop x,y (centre), phone x,y, tilt]
  const OLD = [
    ["Chat app", "where it was said", 270, 370, 100, 215, -7],
    ["Docs app", "where it was written up", 1170, 350, 290, 265, 6],
    ["AI note-taker", "where it was summed up", 340, 620, 100, 440, 5],
    ["Connectors", "so they can talk", 1080, 630, 290, 490, -6],
  ].map((o, i) => {
    const e = document.createElement("div");
    e.className = "old";
    e.innerHTML = `${o[0]}<small>${o[1]}</small>`;
    $("olds").append(e);
    return { e, o };
  });
  const WIRES = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ];
  function render8() {
    const P = still.matches ? 1 : prog($("what")),
      m = L.m,
      p = seg(P, 0.4, 1),
      mid = m ? [195, 340] : [720, 470],
      w = m ? 164 : 320,
      h = m ? 82 : 128;
    const a = 1 - seg(P, 0.31, 0.36),
      b = seg(P, 0.37, 0.42);
    for (const [id, o] of [
      ["wh1", a],
      ["wh2", b],
    ]) {
      $(id).style.opacity = o;
      $(id).style.visibility = o ? "visible" : "hidden";
    }
    const pull = seg(P, 0.02, 0.3);
    const at8 = OLD.map(({ e, o }, i) => {
      const t = ease(seg(P, 0.28 + i * 0.02, 0.4 + i * 0.02)),
        x0 = m ? o[4] : o[2],
        y0 = m ? o[5] : o[3],
        x = mix(x0 + Math.sin(pull * 5 + i * 2) * (m ? 5 : 16), mid[0], t),
        y = mix(y0 + Math.cos(pull * 5 + i * 3) * (m ? 5 : 14), mid[1], t),
        z = 1 - t;
      e.style.width = w + "px";
      e.style.height = h + "px";
      e.style.transform = `translate(${x - w / 2}px,${y - h / 2}px) perspective(900px) rotateY(${o[6] * 2.4 + t * 160 * (i % 2 ? -1 : 1)}deg) rotate(${o[6] * 0.6}deg) scale(${Math.max(z, 0.001)})`;
      e.style.visibility = t == 1 ? "hidden" : "visible";
      return [x, y];
    });
    const wo = 1 - seg(P, 0.27, 0.32),
      sag = m ? 26 : 60;
    $("wires").style.opacity = wo;
    $("wires").style.strokeDashoffset = -P * 500;
    if (!$("wires").firstChild)
      $("wires").innerHTML = WIRES.map(() => "<path/>").join("");
    WIRES.forEach(([i, j], k) => {
      const [A, B] = [at8[i], at8[j]];
      $("wires").children[k].setAttribute(
        "d",
        `M${A[0]} ${A[1]}Q${(A[0] + B[0]) / 2 + (k % 2 ? sag : -sag)} ${(A[1] + B[1]) / 2 + sag} ${B[0]} ${B[1]}`,
      );
    });
    PARTS.forEach((e, i) => {
      const t = ease(seg(p, i * 0.17, 0.3 + i * 0.17)),
        q = 1 - t;
      e.style.transform = `perspective(1200px) translate3d(${m ? q * (i % 2 ? 300 : -300) : q * (i - 1) * 160}px,${q * (m ? 60 : 260)}px,${-q * 700}px) rotateY(${q * (i == 0 ? 70 : i == 2 ? -70 : 0) + (m ? 0 : (1 - i) * 7)}deg) rotateX(${q * (i == 1 ? -70 : 20) + (m ? 6 : 4)}deg)`;
      e.style.opacity = seg(t, 0, 0.25);
    });
    const g = ease(seg(p, 0.66, 0.82));
    $("goal").style.opacity = g;
    $("goal").style.transform = `translateY(${(1 - g) * 40}px)`;
  }
  // act 3
  const p3 = el(W3, "panel", "", ...box),
    l3 = el(W3, "lab", "Thread in # launch", [PX + 26, 86], [30, 204]);
  const b3 = el(
    W3,
    "tbtn",
    "Turn into doc<span>Turn into doc</span>",
    [PX + 20, 642],
    [32, 536],
  );
  const d3 = el(W3, "panel sheet", "", ...box);
  const T3 = [
    ["lab dk2 t", "Beta launch plan", [PX + 34, 92], [34, 208]],
    ["lab dk2", "Decided", [PX + 34, 238], [34, 298]],
    ["lab dk2", "To do", [PX + 34, 356], [34, 376]],
    ["lab f", "Written from a thread in # launch", [PX + 34, 644], [34, 556]],
  ].map((a) => el(W3, ...a));
  const R3 = [
    [
      "P",
      "9:24",
      "ok, thursday the 14th it is",
      "",
      "The beta opens Thursday the 14th.",
      138,
      240,
    ],
    [
      "S",
      "9:26",
      "one wave, first 200 people",
      '<i class="dot"></i>',
      "One wave, for the first 200 people",
      262,
      322,
    ],
    [
      "P",
      "9:28",
      "ok, I’ll write the invite",
      "<i></i>",
      "Priya: write the invite email",
      384,
      402,
    ],
    [
      "T",
      "9:29",
      "I’ll test the form on my phone",
      "<i></i>",
      "Tom: test the form on a phone",
      440,
      448,
    ],
    [
      "L",
      "9:30",
      "I’ll tell support",
      "<i></i>",
      "Lena: tell support",
      496,
      494,
    ],
  ].map((m, i) => {
    const e = el(
      W3,
      "row",
      `<div class="face chat">${who(m[0], m[1], m[2])}</div><div class="face lit">${who(m[0], m[1], m[2])}</div><div class="face ln">${m[3]}${m[4]}</div>`,
      [PX + 20, 136 + i * 98],
      [32, 234 + i * 60],
    );
    return {
      e,
      f: e.children,
      d: [14, m[5] - (136 + i * 98)],
      m: [2, m[6] - (234 + i * 60)],
    };
  });
  const prog = (a) =>
    clamp((scrollY - a.offsetTop) / (a.offsetHeight - innerHeight || 1));
  function render2() {
    const p = still.matches ? 1 : prog($("act2")),
      m = L.m,
      up = ease(seg(p, 0.2, 0.42)),
      up3 = ease(seg(p, 0.42, 0.6));
    for (const e of [p2, l2]) {
      e.style.opacity = up;
      e.style.transform = `translateY(${(1 - up) * 120}px)`;
    }
    for (const e of [q2, ...t2]) {
      e.style.opacity = up3;
      e.style.transform = `translateY(${(1 - up3) * 160}px)`;
    }
    c2.forEach((e) => {
      const t = ease(seg(p, 0.28 + e.i * 0.04, 0.44 + e.i * 0.04));
      e.style.opacity = t;
      e.style.transform = `translateX(${(1 - t) * (e.i == 2 ? -90 : 90)}px)`;
    });
    G2.forEach((g, i) => {
      const press = seg(p, 0.06 + i * 0.13, 0.13 + i * 0.13),
        t = ease(seg(p, 0.16 + i * 0.13, 0.42 + i * 0.13)),
        a = Math.sin(Math.PI * t),
        h = m ? g.m : g.d,
        x0 = m ? 32 : 735,
        y0 = (m ? 250 : 250) + i * (m ? 62 : 92);
      g.e.style.transform = `translate(${mix(x0, h[0], t)}px,${mix(y0, h[1], t) - a * 30}px) rotate(${a * (i % 2 ? -6 : 6)}deg) scale(${mix(1, h[2], t)})`;
      g.e.style.setProperty("--t", 1 - seg(t, 0, 0.04));
      g.e.style.zIndex = t > 0 ? 7 : 6 - i;
      g.e.style.setProperty("--sh", i == 2 || t > 0 ? 1 : 0);
      const R = m ? 20 : 28,
        q = R * seg(t, 0, 0.1);
      g.f.style.borderRadius =
        i == 0
          ? `${R}px ${R}px ${q}px ${q}px`
          : i == 2
            ? `${q}px ${q}px ${R}px ${R}px`
            : q + "px";
      g.ring.style.opacity = Math.sin(Math.PI * press);
      g.ring.style.transform = `scale(${1 + press * 0.5})`;
    });
  }
  function render3() {
    const p = still.matches ? 1 : prog($("act3")),
      m = L.m,
      press = seg(p, 0.16, 0.2),
      up = ease(seg(p, 0.34, 0.62));
    b3.lastChild.style.opacity = press;
    b3.style.transform = `scale(${1 - 0.06 * Math.sin(Math.PI * seg(p, 0.16, 0.24))})`;
    d3.style.transform = `translateY(${(1 - up) * 900}px)`;
    d3.style.visibility = up ? "visible" : "hidden";
    T3.forEach(
      (e, i) => (e.style.opacity = seg(p, 0.62 + i * 0.04, 0.68 + i * 0.04)),
    );
    for (const e of [l3, b3]) e.style.opacity = 1 - seg(p, 0.36, 0.44);
    R3.forEach((r, i) => {
      const lit = seg(p, 0.22 + i * 0.02, 0.25 + i * 0.02),
        t = ease(seg(p, 0.44 + i * 0.05, 0.62 + i * 0.05)),
        done = seg(p, 0.6 + i * 0.05, 0.65 + i * 0.05),
        v = m ? r.m : r.d,
        a = Math.sin(Math.PI * t);
      r.e.style.transform = `translate(${v[0] * t + a * (i % 2 ? 14 : -14)}px,${v[1] * t}px) rotate(${a * (i % 2 ? 2.5 : -2.5)}deg)`;
      r.f[0].style.opacity = lit == 1 ? 0 : 1;
      r.f[1].style.opacity = lit * (1 - done);
      r.f[2].style.opacity = seg(done, 0.4, 1);
    });
  }
  // ---- act 4: shutters, then a question that finds nothing
  const W4 = root.querySelector("#act4 .world");
  const LOCK = `<svg viewBox="2 1 20 21.4"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>`;
  const ROOMS = [
    [
      "# launch",
      0,
      [
        ["S", "date is on the site"],
        ["P", "invite looks great"],
        ["T", "form is fast now"],
        ["L", "support is ready"],
      ],
    ],
    [
      "# founders",
      1,
      [
        ["L", "the lease ends in june"],
        ["S", "new office is nicer"],
        ["L", "let’s tell everyone friday"],
        ["S", "not a word till then"],
      ],
    ],
    [
      "# design",
      0,
      [
        ["P", "rounder corners?"],
        ["T", "always rounder"],
        ["L", "ship it round"],
        ["P", "round it is"],
      ],
    ],
    [
      "Priya, Tom",
      1,
      [
        ["P", "cover for me monday?"],
        ["T", "sure, all good?"],
        ["P", "just the dentist"],
        ["T", "good luck!"],
      ],
    ],
  ].map((g, i) => {
    const e = el(
      W4,
      "room",
      `<b>${g[0]}</b>` +
        g[2]
          .map(
            (x) =>
              `<div class="say">${av(x[0])}${x[1]}<u>${av(x[0])}${x[1]}</u></div>`,
          )
          .join("") +
        '<div class="scan"></div>' +
        (g[1]
          ? `<div class="shutter">${LOCK}<span>Never searched</span></div>`
          : ""),
      [40 + i * 346, 330, 322, 370],
      [i % 2 ? 202 : 14, i < 2 ? 292 : 456, 174, 154],
    );
    e.setAttribute("aria-hidden", "true");
    return {
      e,
      shut: e.querySelector(".shutter"),
      scan: e.querySelector(".scan"),
      lit: [...e.querySelectorAll("u")],
    };
  });
  const ask4 = el(
    W4,
    "ask",
    '<span class="ph">Ask a question…</span><span class="q"></span><b><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></b>',
    [780, 30, 620],
    [14, 132, 362],
  );
  const rep4 = el(
    W4,
    "reply",
    "<b>I don’t know.</b>It isn’t in the docs, files or public channels.",
    [780, 126, 620],
    [14, 200, 362],
  );
  ask4.setAttribute("aria-hidden", "true");
  const Q4 = "Are we moving office?";
  function render4() {
    const p = still.matches ? 1 : prog($("act4")),
      m = L.m;
    let k = 0;
    for (const g of ROOMS)
      if (g.shut) {
        const t = seg(p, 0.1 + k * 0.07, 0.2 + k * 0.07),
          y =
            t < 0.8
              ? Math.pow(t / 0.8, 2)
              : 1 - 0.05 * Math.sin((Math.PI * (t - 0.8)) / 0.2);
        g.shut.style.transform = `translateY(${(y - 1) * 103}%)`;
        g.e.style.transform = `translateY(${8 * Math.sin(Math.PI * seg(t, 0.75, 1))}px)`;
        k++;
      }
    const n = Math.round(seg(p, 0.32, 0.46) * Q4.length),
      q = ask4.querySelector(".q"),
      txt = Q4.slice(0, n);
    if (q.dataset.v !== txt) {
      q.dataset.v = txt;
      q.textContent = txt;
      if (n < Q4.length) q.append(document.createElement("i"));
    }
    ask4.firstChild.style.opacity = n ? 0 : 1;
    ROOMS.forEach((g, i) => {
      const t = seg(p, 0.5 + i * 0.075, 0.6 + i * 0.075),
        w = m ? 174 : 322;
      g.scan.style.transform = `translateX(${mix(-20, w + 20, t)}px)`;
      g.lit.forEach(
        (u, j) =>
          (u.style.opacity = g.shut
            ? 0
            : Math.sin(Math.PI * seg(t, 0.1 + j * 0.12, 0.6 + j * 0.12))),
      );
    });
    const a = ease(seg(p, 0.8, 0.87));
    rep4.style.opacity = a;
    rep4.style.transform = `translateY(${(1 - a) * -40}px)`;
  }
  // ---- act 5: scroll down, travel sideways
  const STOPS = [...root.querySelectorAll(".stop:not(.go)")];
  function render5() {
    if (still.matches) return;
    const raw = prog($("features")),
      p = seg(raw, 0.03, 0.88),
      tail = seg(raw, 0.88, 0.98) * 0.35,
      tr = $("track"),
      x = (tr.scrollWidth - L.vw) * p;
    tr.style.transform = `translateX(${-x}px)`;
    for (const e of STOPS)
      e.style.setProperty(
        "--q",
        clamp(
          (L.vw * (0.62 + tail) - (e.offsetLeft - x)) / (L.vw * 0.55),
        ).toFixed(4),
      );
  }
  // ---- background: each shape sits at its own depth; drifting pauses when off screen
  const BG = [...root.querySelectorAll(".act")].map((a) => ({
    a,
    on: true,
    s: [...a.querySelectorAll(".stage>.bg>span")].map((e) => ({
      e,
      d: +e.dataset.d,
    })),
  }));
  const eye = new IntersectionObserver((es) =>
    es.forEach((x) => {
      BG.find((b) => b.a == x.target).on = x.isIntersecting;
      x.target.classList.toggle("live", x.isIntersecting);
    }),
  );
  BG.forEach((b) => eye.observe(b.a));
  function renderBg() {
    if (still.matches) return;
    for (const b of BG)
      if (b.on) {
        const p = prog(b.a);
        for (const { e, d } of b.s)
          e.style.transform = `translateY(${(0.5 - p) * d * L.vh * 0.55}px)`;
      }
  }
  // ---- act 6: the wall flies together and becomes the button
  const W6 = root.querySelector(".act6 .world");
  const BR = [
    ["S", "200 on the list"],
    ["P", "invite is ready"],
    ["T", "form is fast now"],
    ["L", "support knows"],
    ["P", "morning all"],
    ["T", "cake is ordered"],
    ["L", "slides are in"],
    ["S", "no banner"],
    ["T", "see you at ten"],
    ["P", "ship it"],
  ].map((b, i) => {
    const c = i % 2,
      row = i >> 1,
      e = el(
        W6,
        "brick",
        `<div class="f">${av(b[0])}${b[1]}</div><div class="f"><span>${av(b[0])}${b[1]}</span></div>`,
        [320 + c * 400, 300 + row * 64, 400, 64],
        [22 + c * 173, 230 + row * 50, 173, 50],
      );
    e.setAttribute("aria-hidden", "true");
    const D = [
        [-350, -40],
        [390, -60],
        [-300, 100],
        [440, 70],
        [-360, 190],
        [60, 350],
        [90, -90],
        [420, 190],
        [-60, 170],
        [-120, -250],
      ][i],
      M = [(c ? 6 : -8) + ((i * 7) % 13) - 4, 240 + i * 40 - (230 + row * 50)];
    return { e, D, M, r: ((i * 37) % 23) - 11 };
  });
  function render6() {
    const p = still.matches ? 1 : prog(root.querySelector(".act6")),
      m = L.m,
      s = $("slab");
    BR.forEach((b, i) => {
      const t = ease(seg(p, 0.06 + i * 0.025, 0.42 + i * 0.025)),
        v = m ? b.M : b.D,
        a = Math.sin(Math.PI * t);
      b.e.style.transform = `translate(${v[0] * (1 - t)}px,${v[1] * (1 - t) - a * 40}px) rotate(${b.r * (1 - t) * (m ? 0.4 : 0.7) + a * (i % 2 ? 7 : -7)}deg)`;
      b.e.lastChild.style.opacity = seg(t, 0.35, 0.6);
      const q = 18 * (1 - seg(t, 0.9, 1)),
        R = m ? 26 : 36,
        o = [0, 1, 9, 8].map(
          (k) => (k == i ? mix(18, R, seg(t, 0.9, 1)) : q) + "px",
        );
      b.e.lastChild.style.borderRadius = o.join(" ");
      b.e.firstChild.style.opacity = t > 0.7 ? 0 : 1;
      b.e.lastChild.style.boxShadow = t == 1 ? "0 0 0 1px #ffe24a" : "none";
      b.e.lastChild.firstChild.style.opacity = 1 - seg(p, 0.66, 0.71);
    });
    const z = seg(p, 0.71, 0.76),
      k = seg(p, 0.71, 0.86);
    s.style.opacity = z;
    s.style.visibility = z ? "visible" : "hidden";
    s.style.transform = `scale(${1 + 0.05 * Math.sin(Math.PI * k)})`;
    for (const b of BR) b.e.style.visibility = z == 1 ? "hidden" : "visible";
  }
  function fitMore() {
    for (const id of ["what", "act2", "act3", "act4", "pricing"]) {
      const st = $(id).firstElementChild,
        s = L.s,
        m = L.m;
      st.style.setProperty("--s", s);
      const ox = m
        ? (L.vw - 390 * s) / 2
        : (L.vw - 1440 * s) /
          (id == "act4" || id == "pricing" || id == "what" ? 2 : 1);
      const oy = m ? clamp((L.vh - 60 - 600 * s) / 200) * 70 : 0;
      st.style.setProperty("--ox", ox + "px");
      st.style.setProperty("--oy", oy + "px");
      st.querySelector(".world").style.transform =
        `translate(${ox}px,${m ? 60 - 4 * s + oy : 72 + Math.max(-40 * s, (L.vh - 72 - 780 * s) / 2)}px) scale(${s})`;
    }
  }
  const FL = [...$("foot").querySelectorAll(".fl")];
  let raf = 0;
  const tick = () => {
    raf ||= requestAnimationFrame(() => {
      raf = 0;
      render();
    });
  };
  // the hallway and the footer lean a little with the mouse
  function lean() {
    lx += (mx - lx) * 0.08;
    ly += (my - ly) * 0.08;
    $("world").style.setProperty("--lx", lx.toFixed(3));
    $("world").style.setProperty("--ly", ly.toFixed(3));
    if (scrollY > innerHeight * 3) tick();
    leaning =
      Math.abs(mx - lx) + Math.abs(my - ly) > 0.002
        ? requestAnimationFrame(lean)
        : 0;
  }
  if (matchMedia("(hover:hover) and (pointer:fine)").matches)
    for (const z of [$("stage"), $("foot")])
      z.addEventListener("pointermove", (e) => {
        if (still.matches) return;
        mx = (e.clientX / innerWidth) * 2 - 1;
        my = (e.clientY / innerHeight) * 2 - 1;
        leaning ||= requestAnimationFrame(lean);
      });
  addEventListener("scroll", tick, { passive: true, signal });
  addEventListener("resize", fit, { signal });
  still.addEventListener("change", fit, { signal });
  fit();
  document.fonts.ready.then(() => signal.aborted || fit());
  return () => {
    stop.abort();
    eye.disconnect();
    cancelAnimationFrame(raf);
    cancelAnimationFrame(leaning);
  };
}
