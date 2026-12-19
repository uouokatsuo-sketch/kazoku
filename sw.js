// アプリとして追加できるようにするための、いちばん小さいしくみ（中身は保存しません）
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
