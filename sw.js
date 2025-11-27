const CACHE_NAME = 'post-app-cache-v1';
const urlsToCache = [
  '/',
  '/自动出帖子.html',
  // 注意：因为您的CSS和JS都是内联在HTML里的，所以我们只需要缓存HTML文件本身。
  // 如果未来您把CSS和JS分离成独立文件，需要在这里把它们的名字也加进去。
];

// 监听 install 事件，在其中缓存资源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// 拦截网络请求，如果缓存中有，则从缓存返回
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 如果缓存中有匹配的响应，则返回它
        if (response) {
          return response;
        }
        // 否则，正常发起网络请求
        return fetch(event.request);
      }
    )
  );
});