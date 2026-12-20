(() => {
 const articles = [...document.querySelectorAll('.plate')];
 const nav = [...document.querySelectorAll('.topnav a')];
 const dialog = document.querySelector('#lightbox');
 const enlarged = dialog.querySelector('img');
 let current = null;
 function show() {
   const id = articles.some(a => '#' + a.id === location.hash) ? location.hash.slice(1) : articles[0].id;
   articles.forEach(a => a.hidden = a.id !== id);
   nav.forEach(a => { if(a.hash === '#' + id) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
   const article = document.getElementById(id);
   document.title = article.querySelector('h1').textContent.trim().replace(/\s+/g,' ') + ' — The Flower of Life';
   if (current !== id) { window.scrollTo(0, 0); current = id; }
 }
 window.addEventListener('hashchange', show);
 show();
 document.getElementById('print').addEventListener('click', () => window.print());
 document.querySelectorAll('.image-open').forEach(button => button.addEventListener('click', () => {
   const source = button.querySelector('img');
   enlarged.src = source.currentSrc || source.src;
   enlarged.alt = source.alt;
   dialog.showModal();
 }));
 dialog.querySelector('.close').addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
 dialog.addEventListener('close', () => { enlarged.removeAttribute('src'); enlarged.alt = ''; });
})();
