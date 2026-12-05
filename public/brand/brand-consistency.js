(()=> {
  const css='/brand/brand-consistency.css';
  if(!document.querySelector('link[data-iw-brand]')) {
    const l=document.createElement('link'); l.rel='stylesheet'; l.href=css; l.dataset.iwBrand='1'; document.head.appendChild(l);
  }

  // Keep navigation native and immediate; do not cover pages with an artificial loader.
  // Warm same-origin destinations when a visitor shows clear intent to navigate.
  const prefetched = new Set();
  function prefetchPage(url) {
    if (url.origin !== location.origin || url.pathname === location.pathname || prefetched.has(url.href)) return;
    if (!/^https?:$/.test(url.protocol)) return;
    prefetched.add(url.href);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url.href;
    link.as = 'document';
    document.head.appendChild(link);
  }
  document.addEventListener('pointerover', event => {
    const anchor = event.target.closest && event.target.closest('a[href]');
    if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;
    try { prefetchPage(new URL(anchor.href, location.href)); } catch (_) {}
  }, { passive: true });
  document.addEventListener('focusin', event => {
    const anchor = event.target.closest && event.target.closest('a[href]');
    if (!anchor || (anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;
    try { prefetchPage(new URL(anchor.href, location.href)); } catch (_) {}
  });
  
  // Use the supplied IdeaWonder symbol as the browser tab and touch icon.
  const icon='/brand/ideawonder-icon.png';
  [['icon','image/png'],['shortcut icon','image/png'],['apple-touch-icon','image/png']].forEach(([rel,type])=>{
    let link=document.querySelector('link[rel="'+rel+'"]');
    if(!link){link=document.createElement('link');link.rel=rel;document.head.appendChild(link);}
    link.href=icon; if(type)link.type=type;
  });
  if(!document.querySelector('meta[name="theme-color"]')){
    const meta=document.createElement('meta');meta.name='theme-color';meta.content='#1446ff';document.head.appendChild(meta);
  }

  const old=document.querySelector('#nav')||document.querySelector('body>nav');
  if(old)old.remove();
  const header=document.createElement('header');header.id='iw-site-header';header.innerHTML=`
  <div class="iw-nav-inner">
  <a class="iw-logo" href="/" aria-label="IdeaWonder AI home"><img src="/brand/ideawonder-logo-horizontal.webp" alt="IdeaWonder AI"></a>
  <button class="iw-burger" type="button" aria-label="Toggle navigation" aria-expanded="false">☰</button>
  <ul class="iw-links">
  <li class="iw-service"><button class="iw-service-toggle" type="button" aria-expanded="false">Services⌄</button><div class="iw-dropdown">
  <a href="/services/seo-ai-search">SEO / AI Search</a><a href="/services/social-media-marketing">Social Media Marketing</a><a href="/services/performance-marketing">Performance Marketing</a><a href="/services/lead-generation">Lead Generation</a><a href="/services/business-automation">Business Automation</a></div></li>
  <li><a href="/case-study">Case Study</a></li><li><a href="/blogs">Blog</a></li><li><a href="/contact">Contact Us</a></li></ul>
  <a class="iw-cta" href="/contact">Build Your Growth Strategy</a></div>`;
  document.body.prepend(header);
  const path=location.pathname.replace(/\/$/,'')||'/';
  header.querySelectorAll('.iw-links a').forEach(a=>{const p=a.getAttribute('href');if(p===path)a.setAttribute('aria-current','page')});
  const burger=header.querySelector('.iw-burger');burger.addEventListener('click',()=>{const open=header.classList.toggle('iw-open');burger.setAttribute('aria-expanded',String(open));burger.textContent=open?'×':'☰'});
  const toggle=header.querySelector('.iw-service-toggle');toggle.addEventListener('click',()=>{const li=toggle.closest('.iw-service');const open=li.classList.toggle('iw-expanded');toggle.setAttribute('aria-expanded',String(open))});

  // Visible, accessible breadcrumbs and matching BreadcrumbList structured data.
  const pages={
    '/services/seo-ai-search':{name:'SEO & AI Search',group:'Services'},
    '/services/social-media-marketing':{name:'Social Media Marketing',group:'Services'},
    '/services/performance-marketing':{name:'Performance Marketing',group:'Services'},
    '/services/lead-generation':{name:'Lead Generation',group:'Services'},
    '/services/business-automation':{name:'Business Automation',group:'Services'},
    '/case-study':{name:'Case Study'},
    '/blogs':{name:'Blog'},
    '/contact':{name:'Contact Us'}
  };
  const page=pages[path];
  if(page&&!document.querySelector('.iw-breadcrumb')){
    const nav=document.createElement('nav');nav.className='iw-breadcrumb';nav.setAttribute('aria-label','Breadcrumb');
    const parts=['<a href="/">Home</a>'];
    if(page.group)parts.push('<span class="iw-breadcrumb-sep" aria-hidden="true">/</span><span class="iw-breadcrumb-group">Services</span>');
    parts.push('<span class="iw-breadcrumb-sep" aria-hidden="true">/</span><span class="iw-breadcrumb-current" aria-current="page">'+page.name+'</span>');
    nav.innerHTML='<div class="iw-breadcrumb-inner">'+parts.join('')+'</div>';
    header.insertAdjacentElement('afterend',nav);

    const items=[{'@type':'ListItem',position:1,name:'Home',item:location.origin+'/'}];
    items.push({'@type':'ListItem',position:2,name:page.name,item:location.origin+path});
    const schema=document.createElement('script');schema.type='application/ld+json';
    schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items});
    document.head.appendChild(schema);
  }
  if(path==='/'){
    const schema=document.createElement('script');schema.type='application/ld+json';
    schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'IdeaWonder AI',url:location.origin,logo:location.origin+'/brand/ideawonder-logo-horizontal.png'});
    document.head.appendChild(schema);
  }
})();