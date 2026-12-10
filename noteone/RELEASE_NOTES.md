# v4.15-noteone · 2026-12-11

- 在登录门禁页（`gatePage`）及主页面 `<head>` 最顶部内联加入立即注销历史 Service Worker 与清理 `caches` 的逻辑，确保未登录状态也能第一时间卸载旧版离线缓存。
- 优化自毁版 `sw.js`，移除激活时的额外 `client.navigate` 跳转，避免刷新循环。

验证：通过 `node --check` 与本地 4 项单元测试（`test-link-speed.cjs`、`test-new-tools.cjs`、`test-book-cache.cjs`、`test-offline.cjs`）。已注册旧版离线 Service Worker 的浏览器需执行一次绕过缓存刷新（`Ctrl+Shift+R`）或清除站点数据以触发接管。
