self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate')
    e.respondWith(fetch(e.request).catch(() =>
      new Response('ইন্টারনেট সংযোগ নেই', {headers: {'Content-Type': 'text/html; charset=utf-8'}})));
});
