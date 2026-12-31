(function analytics(ID, HOST) {
  var d = document, KEY = 'tailor-analytics', choice = null, loaded = false, bar;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  // Time zone stands in for location: Europe, plus the EU's Atlantic islands, Iceland and Cyprus.
  var zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var ask = /^Europe\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|^Asia\/(Nicosia|Famagusta)|^Arctic\//.test(zone);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  function load() {
    window['ga-disable-' + ID] = false;
    if (loaded) return; loaded = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    if (location.hostname !== HOST) return; // a local preview isn't a visit
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; d.head.appendChild(s);
  }
  function set(v) {
    choice = v; try { localStorage.setItem(KEY, v); } catch (e) {}
    if (bar) { bar.remove(); bar = null; }
    if (v === 'yes') load();
    else {
      window['ga-disable-' + ID] = true;
      d.cookie.split('; ').forEach(function (c) { var n = c.split('=')[0]; if (/^_ga/.test(n)) ['', ';domain=' + location.hostname, ';domain=.' + location.hostname, ';domain=.' + location.hostname.split('.').slice(-2).join('.')].forEach(function (x) { d.cookie = n + '=;max-age=0;path=/' + x; }); });
    }
    var st = d.querySelector('[data-ga-status]'); if (st) st.textContent = v === 'yes' ? 'Analytics is on.' : 'Analytics is off.';
  }
  // The homepage's top section is called "sites" in the page; "hero" is clearer in reports.
  function part(el) { var x = el.closest('[data-section]'); return x ? x.dataset.section.replace(/^sites$/, 'hero') : ''; }
  // Every event says what (item) and where (area): the menu, the footer or a section of the page.
  function send(name, item, el) {
    if (!loaded || choice === 'no') return false;
    gtag('event', name, { item: item.trim().replace(/\s+/g, ' ').slice(0, 90), area: el.closest('.nav') ? 'menu' : el.closest('footer') ? 'footer' : part(el) || 'page' });
    return true;
  }

  if (choice === 'yes' || (!ask && choice !== 'no')) load();
  else if (!choice) {
    bar = d.createElement('div'); bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Analytics choice');
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:99;max-width:560px;padding:16px 18px;border-radius:20px;background:#17171A;color:#F5F4F1;border:1px solid #2C2C31;display:flex;flex-wrap:wrap;gap:12px;align-items:center;font-size:16px';
    bar.innerHTML = '<span style="flex:1 1 240px">Can we use Google Analytics cookies to see how this site is used?</span><span style="display:flex;gap:8px"><button class="btn" data-ga="no">No</button><button class="btn" data-ga="yes">Yes</button></span>';
    d.body.appendChild(bar);
  }

  // Capture phase, so the page's own handlers can't hide a click from us.
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a,button,summary'); if (!t) return;
    if (t.dataset.ga) return set(t.dataset.ga);
    var href = t.getAttribute('href') || '', from = t.dataset.copyFrom, m;
    if (from) {
      // Prompts: "gp" on the homepage, "p-<industry>-<site>" on a site's own page and the industry pages, "p-<tool>" on a comparison page.
      if (from === 'gp') return send('copy_prompt', t.dataset.key.replace('/', '-'), t);
      if (/^p-/.test(from)) return send('copy_prompt', ((m = location.pathname.match(/compare\/([^/.]+)/)) ? m[1] + '-' : '') + from.slice(2), t);
      var src = d.getElementById(from), text = src ? src.textContent : '';
      // An install is the npx command or the older plugin command. The update command (tailor@latest) isn't one.
      return send(/@logichuddle\/tailor(?!@)|plugin install tailor/.test(text) ? 'copy_install' : 'copy_command', text, t);
    }
    // A card or link that leads to a site's own page.
    if (t.host === location.host && (m = t.pathname.match(/\/site\/([^/.]+)/))) return send('view_site', m[1], t);
    if (t.closest('.inds')) return send('open_folder', t.dataset.f || 'all', t);
    if (t.tagName === 'SUMMARY') return t.parentNode.open || send('open_folder', t.parentNode.id.replace(/^f-/, '') || t.textContent, t);
    if ((m = href.match(/(?:demos|library)\/(.+?)\/?$/))) {
      return send('open_demo', m[1].replace('/', '-'), t);
    }
    if (/^https:\/\/github\.com\/LogicHuddle\/tailor/.test(href)) return send('github_click', href.replace(/^.*LogicHuddle\/tailor/, '') || '/', t);
    if (t.tagName === 'BUTTON') return send('button_click', t.getAttribute('aria-label') || t.textContent, t);
    if (href) send('link_click', t.host === location.host ? t.pathname + t.hash : t.href, t);
  }, true);

  // A section counts as read once its heading has been on screen for a second.
  var wait = new Map(), eye = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      var h = x.target; clearTimeout(wait.get(h));
      if (x.isIntersecting) wait.set(h, setTimeout(function () {
        if (send('section_view', part(h) || h.textContent, h)) eye.unobserve(h);
      }, 1000));
    });
  }, { threshold: 1 });
  d.querySelectorAll('main h2:not([aria-live])').forEach(function (h) { eye.observe(h); });
})("G-H7ZFP7WMHE", "madewithtailor.com");
