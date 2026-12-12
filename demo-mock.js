// GitHub Pages 纯静态演示站 Mock 层：拦截 /api/* 请求并使用 localStorage 持久化演示数据
(function () {
  const DEMO_KEY = "bm_demo_db_v1";
  const DEMO_TOKEN = "demo-admin-token";
  try {
    if (!localStorage.getItem("bm_token")) localStorage.setItem("bm_token", DEMO_TOKEN);
  } catch {}

  function colorSvg(ch, bg) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${bg}"/><text x="16" y="21.5" font-size="16" font-weight="600" text-anchor="middle" fill="#fff" font-family="-apple-system,BlinkMacSystemFont,sans-serif">${ch}</text></svg>`;
    return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
  }

  const PALETTE = ["#0a84ff", "#30d158", "#ff9f0a", "#bf5af2", "#ff375f", "#5e5ce6", "#64d2ff", "#ff6961"];
  function iconForHost(host) {
    let h = 0;
    for (let i = 0; i < host.length; i++) h = (h * 31 + host.charCodeAt(i)) >>> 0;
    const ch = (host.replace(/^www\./, "").charAt(0) || "?").toUpperCase();
    return colorSvg(ch, PALETTE[h % PALETTE.length]);
  }

  function initialDb() {
    const now = Date.now();
    const groups = [
      { id: "personal", name: "常用导航", sort: 0 },
      { id: "ai", name: "AI 工具", sort: 1 },
      { id: "dev", name: "开发与云", sort: 2 },
      { id: "media", name: "效率与阅读", sort: 3 },
    ];
    const categories = [
      { id: "c-search", name: "搜索与资讯", sort: 0, group: "personal", created_at: now },
      { id: "c-tools", name: "在线工具", sort: 1, group: "personal", created_at: now },
      { id: "c-ai-chat", name: "对话助手", sort: 0, group: "ai", created_at: now },
      { id: "c-ai-create", name: "绘图与创意", sort: 1, group: "ai", created_at: now },
      { id: "c-dev-code", name: "代码与文档", sort: 0, group: "dev", created_at: now },
      { id: "c-dev-cloud", name: "云服务部署", sort: 1, group: "dev", created_at: now },
      { id: "c-read", name: "博客与社区", sort: 0, group: "media", created_at: now },
    ];
    const bookmarks = [
      { id: "b1", category_id: "c-search", title: "Google", url: "https://www.google.com", icon: null, note: "全球搜索入口，支持拼音首字母如 gg 快速检索", sort: 0, group: "personal", visits: 18, last_visit_at: now - 3600000, created_at: now },
      { id: "b2", category_id: "c-search", title: "百度一下", url: "https://www.baidu.com", icon: null, note: "中文搜索常用入口（演示备注：点击橙色角标可查看完整备注）", sort: 1, group: "personal", visits: 12, last_visit_at: now - 7200000, created_at: now },
      { id: "b3", category_id: "c-search", title: "Wikipedia", url: "https://zh.wikipedia.org", icon: null, note: "", sort: 2, group: "personal", visits: 5, last_visit_at: now - 86400000, created_at: now },
      { id: "b4", category_id: "c-tools", title: "Excalidraw 手绘白板", url: "https://excalidraw.com", icon: null, note: "轻量好用的架构图手绘白板", sort: 0, group: "personal", visits: 9, last_visit_at: now - 1800000, created_at: now },
      { id: "b5", category_id: "c-tools", title: "TinyPNG 图片压缩", url: "https://tinypng.com", icon: null, note: "", sort: 1, group: "personal", visits: 4, last_visit_at: now - 43200000, created_at: now },
      { id: "b6", category_id: "c-tools", title: "Transform 工具集", url: "https://transform.tools", icon: null, note: "JSON / TS / YAML 格式互转", sort: 2, group: "personal", visits: 6, last_visit_at: now - 14400000, created_at: now },

      { id: "b7", category_id: "c-ai-chat", title: "DeepSeek", url: "https://chat.deepseek.com", icon: null, note: "深度求索对话模型", sort: 0, group: "ai", visits: 24, last_visit_at: now - 900000, created_at: now },
      { id: "b8", category_id: "c-ai-chat", title: "ChatGPT", url: "https://chatgpt.com", icon: null, note: "", sort: 1, group: "ai", visits: 15, last_visit_at: now - 5400000, created_at: now },
      { id: "b9", category_id: "c-ai-chat", title: "Claude", url: "https://claude.ai", icon: null, note: "", sort: 2, group: "ai", visits: 11, last_visit_at: now - 10800000, created_at: now },
      { id: "b10", category_id: "c-ai-create", title: "Gemini", url: "https://gemini.google.com", icon: null, note: "", sort: 0, group: "ai", visits: 10, last_visit_at: now - 21600000, created_at: now },
      { id: "b11", category_id: "c-ai-create", title: "Perplexity", url: "https://www.perplexity.ai", icon: null, note: "AI 联网检索问答", sort: 1, group: "ai", visits: 7, last_visit_at: now - 32400000, created_at: now },

      { id: "b12", category_id: "c-dev-code", title: "GitHub · Web Book 源码", url: "https://github.com/gaigogogo/web-book", icon: null, note: "本项目开源仓库，含 EdgeOne 与 CF 历史版本", sort: 0, group: "dev", visits: 20, last_visit_at: now - 600000, created_at: now },
      { id: "b13", category_id: "c-dev-code", title: "MDN Web Docs", url: "https://developer.mozilla.org", icon: null, note: "前端 Web API 权威文档", sort: 1, group: "dev", visits: 14, last_visit_at: now - 12000000, created_at: now },
      { id: "b14", category_id: "c-dev-code", title: "Can I use", url: "https://caniuse.com", icon: null, note: "", sort: 2, group: "dev", visits: 3, last_visit_at: now - 90000000, created_at: now },
      { id: "b15", category_id: "c-dev-cloud", title: "Cloudflare Dashboard", url: "https://dash.cloudflare.com", icon: null, note: "", sort: 0, group: "dev", visits: 8, last_visit_at: now - 25000000, created_at: now },
      { id: "b16", category_id: "c-dev-cloud", title: "EdgeOne Pages", url: "https://console.tencentcloud.com/edgeone/pages", icon: null, note: "腾讯云 EdgeOne 控制台", sort: 1, group: "dev", visits: 16, last_visit_at: now - 4000000, created_at: now },

      { id: "b17", category_id: "c-read", title: "作者博客 · 090803.xyz", url: "https://www.090803.xyz/feed/10", icon: null, note: "Web Book 完整介绍与版本更新历史", sort: 0, group: "media", visits: 13, last_visit_at: now - 5000000, created_at: now },
      { id: "b18", category_id: "c-read", title: "Hacker News", url: "https://news.ycombinator.com", icon: null, note: "", sort: 1, group: "media", visits: 6, last_visit_at: now - 60000000, created_at: now },
    ];
    const icons = {};
    for (const b of bookmarks) {
      try {
        const h = new URL(b.url).host;
        if (h && !icons[h]) icons[h] = iconForHost(h);
      } catch {}
    }
    const site = { name: "Web Book 演示站", author: "gai溜子到处跑", url: "github.com/gaigogogo/web-book" };
    return { groups, categories, bookmarks, icons, site };
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(DEMO_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.bookmarks) && Array.isArray(parsed.categories)) return parsed;
      }
    } catch {}
    const init = initialDb();
    saveDb(init);
    return init;
  }

  function saveDb(db) {
    try { localStorage.setItem(DEMO_KEY, JSON.stringify(db)); } catch {}
  }

  function jsonResp(body, status) {
    return new Response(JSON.stringify(body), {
      status: status || 200,
      headers: { "content-type": "application/json; charset=utf-8" },
    });
  }

  function uuid() {
    if (crypto && crypto.randomUUID) return crypto.randomUUID();
    return "id-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }

  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    let u;
    try { u = new URL(urlStr, location.origin); } catch { return origFetch(input, init); }
    if (!u.pathname.startsWith("/api/")) return origFetch(input, init);

    const method = ((init && init.method) || "GET").toUpperCase();
    const path = u.pathname.replace(/^\/api\/?/, "").replace(/\/+$/, "");
    const parts = path.split("/").filter(Boolean);
    const head = parts[0] || "";
    let body = {};
    if (init && typeof init.body === "string") {
      try { body = JSON.parse(init.body); } catch {}
    }

    const db = loadDb();

    if (head === "health") return jsonResp({ ok: true });
    if (head === "version") return jsonResp({ version: "v4.15-demo" });
    if (head === "check-update") return jsonResp({ current: "v4.15-demo", latest: "v4.15-demo", hasUpdate: false, url: "https://github.com/gaigogogo/web-book/releases" });
    if (head === "login") return jsonResp({ ok: true, token: DEMO_TOKEN, role: "admin" });
    if (head === "logout") return jsonResp({ ok: true });
    if (head === "access") return jsonResp({ gate: false, key: "demo-mode-no-gate" });

    if (head === "bootstrap") {
      return jsonResp({
        version: 3,
        groups: db.groups,
        categories: db.categories,
        bookmarks: db.bookmarks,
        site: db.site,
        icons: db.icons,
        authRole: "admin",
      });
    }

    if (head === "categories") {
      if (method === "GET") return jsonResp(db.categories);
      if (method === "POST") {
        const maxSort = db.categories.reduce((m, c) => Math.max(m, c.sort || 0), 0);
        const cat = { id: uuid(), name: String(body.name || "未命名"), sort: body.sort != null ? Number(body.sort) : maxSort + 1, group: body.group || "personal", created_at: Date.now() };
        db.categories.push(cat);
        saveDb(db);
        return jsonResp(cat, 201);
      }
      const id = parts[1];
      if (method === "PUT" || method === "PATCH") {
        const c = db.categories.find((x) => x.id === id);
        if (!c) return jsonResp({ error: "not found" }, 404);
        if (body.name != null) c.name = String(body.name);
        if (body.sort != null) c.sort = Number(body.sort);
        if (body.group && body.group !== c.group) {
          c.group = body.group;
          db.bookmarks.forEach((b) => { if (b.category_id === id) b.group = body.group; });
        }
        saveDb(db);
        return jsonResp(c);
      }
      if (method === "DELETE") {
        db.categories = db.categories.filter((x) => x.id !== id);
        db.bookmarks = db.bookmarks.filter((x) => x.category_id !== id);
        saveDb(db);
        return jsonResp({ ok: true });
      }
    }

    if (head === "bookmarks") {
      if (method === "GET") return jsonResp(db.bookmarks);
      if (parts[1] === "batch" && method === "POST") {
        const idSet = new Set((body.ids || []).map(String));
        if (body.action === "delete") {
          const before = db.bookmarks.length;
          db.bookmarks = db.bookmarks.filter((b) => !idSet.has(b.id));
          saveDb(db);
          return jsonResp({ ok: true, deleted: before - db.bookmarks.length });
        }
        if (body.action === "move") {
          let updated = 0;
          db.bookmarks.forEach((b) => {
            if (!idSet.has(b.id)) return;
            if (body.group) b.group = body.group;
            if (body.category_id !== undefined) b.category_id = body.category_id || null;
            updated++;
          });
          saveDb(db);
          return jsonResp({ ok: true, updated });
        }
      }
      if (parts[1] === "import" && method === "POST") {
        const items = Array.isArray(body.items) ? body.items : [];
        const targetGroup = body.group || "personal";
        const skipDuplicates = body.skipDuplicates !== false;
        const norm = (s) => { try { const p = new URL(s); return p.protocol.toLowerCase() + "//" + p.host.toLowerCase() + p.pathname.replace(/\/+$/, "") + p.search; } catch { return null; } };
        const exist = new Set(db.bookmarks.map((b) => norm(b.url)).filter(Boolean));
        const catMap = new Map();
        db.categories.forEach((c) => { if (c.group === targetGroup) catMap.set(c.name.trim().toLowerCase(), c.id); });
        let maxCs = db.categories.reduce((m, c) => Math.max(m, c.sort || 0), 0);
        let maxBs = db.bookmarks.reduce((m, b) => Math.max(m, b.sort || 0), 0);
        let imported = 0, skipped = 0, categoriesCreated = 0;
        for (const it of items) {
          const nu = norm(it.url);
          if (!nu || (skipDuplicates && exist.has(nu))) { skipped++; continue; }
          exist.add(nu);
          let cid = null;
          const cname = String(it.categoryName || "").trim();
          if (cname) {
            const k = cname.toLowerCase();
            if (catMap.has(k)) cid = catMap.get(k);
            else {
              cid = uuid(); maxCs += 1;
              db.categories.push({ id: cid, name: cname, sort: maxCs, group: targetGroup, created_at: Date.now() });
              catMap.set(k, cid); categoriesCreated++;
            }
          }
          maxBs += 1;
          try { const h = new URL(it.url).host; if (h && !db.icons[h]) db.icons[h] = iconForHost(h); } catch {}
          db.bookmarks.push({ id: uuid(), category_id: cid, title: it.title || it.url, url: it.url, icon: null, note: it.note || null, sort: maxBs, group: targetGroup, visits: 0, last_visit_at: null, created_at: Date.now() });
          imported++;
        }
        saveDb(db);
        return jsonResp({ ok: true, imported, skipped, categoriesCreated });
      }
      if (parts[1] && parts[2] === "visit" && method === "POST") {
        const b = db.bookmarks.find((x) => x.id === parts[1]);
        if (!b) return jsonResp({ error: "not found" }, 404);
        b.visits = (Number(b.visits) || 0) + 1;
        b.last_visit_at = Date.now();
        saveDb(db);
        return jsonResp({ ok: true, visits: b.visits, last_visit_at: b.last_visit_at });
      }
      if (method === "POST") {
        const maxSort = db.bookmarks.reduce((m, b) => Math.max(m, b.sort || 0), 0);
        try { const h = new URL(body.url).host; if (h && !db.icons[h]) db.icons[h] = iconForHost(h); } catch {}
        const bm = { id: uuid(), category_id: body.category_id || null, title: body.title || body.url, url: body.url, icon: body.icon || null, note: body.note || null, sort: body.sort != null ? Number(body.sort) : maxSort + 1, group: body.group || "personal", visits: 0, last_visit_at: null, created_at: Date.now() };
        db.bookmarks.push(bm);
        saveDb(db);
        return jsonResp(bm, 201);
      }
      const id = parts[1];
      if (method === "PUT" || method === "PATCH") {
        const b = db.bookmarks.find((x) => x.id === id);
        if (!b) return jsonResp({ error: "not found" }, 404);
        ["title", "url", "icon", "sort"].forEach((f) => { if (body[f] != null) b[f] = f === "sort" ? Number(body[f]) : body[f]; });
        if (body.category_id !== undefined) b.category_id = body.category_id;
        if (body.note !== undefined) b.note = body.note ? String(body.note) : null;
        if (body.group) b.group = body.group;
        saveDb(db);
        return jsonResp(b);
      }
      if (method === "DELETE") {
        db.bookmarks = db.bookmarks.filter((x) => x.id !== id);
        saveDb(db);
        return jsonResp({ ok: true });
      }
    }

    if (head === "groups") {
      if (method === "GET") return jsonResp(db.groups);
      if (method === "POST") {
        const maxSort = db.groups.reduce((m, g) => Math.max(m, g.sort || 0), 0);
        const g = { id: uuid().slice(0, 8), name: String(body.name || "新分区"), sort: maxSort + 1 };
        db.groups.push(g);
        saveDb(db);
        return jsonResp(g, 201);
      }
      const id = parts[1];
      if (method === "PUT" || method === "PATCH") {
        const g = db.groups.find((x) => x.id === id);
        if (!g) return jsonResp({ error: "not found" }, 404);
        if (body.name != null) g.name = String(body.name);
        if (body.sort != null) g.sort = Number(body.sort);
        saveDb(db);
        return jsonResp(g);
      }
      if (method === "DELETE") {
        const fallback = (db.groups.find((x) => x.id !== id) || {}).id || "personal";
        db.categories.forEach((c) => { if (c.group === id) c.group = fallback; });
        db.bookmarks.forEach((b) => { if (b.group === id) b.group = fallback; });
        db.groups = db.groups.filter((x) => x.id !== id);
        saveDb(db);
        return jsonResp({ ok: true, fallback });
      }
    }

    if (head === "site") {
      if (method === "GET") return jsonResp(db.site);
      if (method === "PUT" || method === "PATCH") {
        if (body.name != null) db.site.name = String(body.name);
        if (body.author != null) db.site.author = String(body.author);
        if (body.url != null) db.site.url = String(body.url);
        saveDb(db);
        return jsonResp(db.site);
      }
    }

    if (head === "backup" && method === "GET") {
      return jsonResp({ version: 3, generator: "web-book-demo", exportedAt: new Date().toISOString(), groups: db.groups, categories: db.categories, bookmarks: db.bookmarks, icons: db.icons });
    }
    if (head === "restore" && method === "POST") {
      if (Array.isArray(body.categories) && Array.isArray(body.bookmarks)) {
        db.categories = body.categories;
        db.bookmarks = body.bookmarks;
        if (Array.isArray(body.groups) && body.groups.length) db.groups = body.groups;
        if (body.icons) db.icons = body.icons;
        saveDb(db);
        return jsonResp({ ok: true, categories: db.categories.length, bookmarks: db.bookmarks.length, icons: Object.keys(db.icons).length });
      }
      return jsonResp({ error: "invalid backup" }, 400);
    }
    if (head === "data" && method === "DELETE") {
      db.categories = []; db.bookmarks = []; db.icons = {};
      saveDb(db);
      return jsonResp({ ok: true });
    }
    if (head === "icons" && parts[1] === "refresh" && method === "POST") {
      db.bookmarks.forEach((b) => { try { const h = new URL(b.url).host; if (h) db.icons[h] = iconForHost(h); } catch {} });
      saveDb(db);
      return jsonResp({ ok: true, hosts: Object.keys(db.icons).length, cached: Object.keys(db.icons).length });
    }
    if (head === "url-metadata" && method === "POST") {
      try { return jsonResp({ status: "ok", title: new URL(body.url).hostname }); } catch { return jsonResp({ error: "无效 URL" }, 400); }
    }
    if (head === "check-links" && method === "POST") {
      const results = (body.ids || []).map((id) => {
        const b = db.bookmarks.find((x) => x.id === id);
        return b ? { id: b.id, url: b.url, status: "ok", http_status: 200, checked_at: Date.now() } : null;
      }).filter(Boolean);
      return jsonResp({ results });
    }
    if (["backup-email", "password"].includes(head)) {
      return jsonResp({ error: "纯静态演示模式不支持服务端邮件/密码修改" }, 400);
    }

    return jsonResp({ error: "not found" }, 404);
  };

  window.addEventListener("DOMContentLoaded", function () {
    const badge = document.querySelector(".platform-badge");
    if (badge) badge.textContent = "GitHub 演示";
    const btnLogin = document.getElementById("btnLogin");
    if (btnLogin) {
      const resetBtn = document.createElement("button");
      resetBtn.className = "ghost";
      resetBtn.type = "button";
      resetBtn.textContent = "重置演示";
      resetBtn.title = "恢复默认演示书签数据";
      resetBtn.onclick = function () {
        localStorage.removeItem(DEMO_KEY);
        localStorage.removeItem("bm_snapshot");
        location.reload();
      };
      btnLogin.parentNode.insertBefore(resetBtn, btnLogin);
      btnLogin.style.display = "none";
    }
  });
})();
