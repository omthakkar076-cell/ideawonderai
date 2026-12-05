(()=> {
  const css='/brand/brand-consistency.css';
  if(!document.querySelector('link[data-iw-brand]')) {
    const l=document.createElement('link'); l.rel='stylesheet'; l.href=css; l.dataset.iwBrand='1'; document.head.appendChild(l);
  }

  const transitionStyle=document.createElement('style');
  transitionStyle.textContent=`
    #iw-page-transition{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.97);opacity:0;visibility:hidden;transition:opacity .16s ease,visibility .16s ease;pointer-events:none}
    #iw-page-transition.iw-show{opacity:1;visibility:visible;pointer-events:auto}
    #iw-page-transition .iw-loader{display:flex;flex-direction:column;align-items:center;gap:14px;color:#17213a;font:600 12px Inter,Arial,sans-serif;letter-spacing:.08em}
    #iw-page-transition img{width:180px;height:auto;object-fit:contain}
    #iw-page-transition .iw-spinner{width:26px;height:26px;border:3px solid #dce6ff;border-top-color:#1446ff;border-radius:50%;animation:iwspin .7s linear infinite}
    @keyframes iwspin{to{transform:rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){#iw-page-transition{transition:none}#iw-page-transition .iw-spinner{animation:none}}
  `;
  document.head.appendChild(transitionStyle);
  function showPageTransition(){
    if(document.getElementById('iw-page-transition'))return;
    const layer=document.createElement('div');layer.id='iw-page-transition';layer.setAttribute('role','status');layer.setAttribute('aria-label','Loading page');
    layer.innerHTML='<div class="iw-loader"><img src="/brand/ideawonder-logo-horizontal.webp" alt="IdeaWonder AI"><span class="iw-spinner" aria-hidden="true"></span><span>LOADING</span></div>';
    document.body.appendChild(layer);
    requestAnimationFrame(()=>layer.classList.add('iw-show'));
  }
  document.addEventListener('click',event=>{
    const anchor=event.target.closest&&event.target.closest('a[href]');
    if(!anchor||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if((anchor.target&&anchor.target!=='_self')||anchor.hasAttribute('download'))return;
    const url=new URL(anchor.href,location.href);
    if(url.origin!==location.origin||url.pathname===location.pathname&&url.search===location.search)return;
    if(url.hash&&url.pathname===location.pathname)return;
    showPageTransition();
  },true);
  window.addEventListener('pageshow',()=>{const layer=document.getElementById('iw-page-transition');if(layer)layer.remove()});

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