(()=> {
  // Shared stylesheet is linked in each page head to prevent a flash of unstyled navigation.

  // Navigation uses normal document links. Avoid custom document prefetching.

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

  // Non-home pages render the shared header directly in HTML, before scripts run.
  // The homepage retains its own static header. No JavaScript header replacement is used.
  const header=document.querySelector('#iw-site-header');
  if(header){
    const path=location.pathname.replace(/\/$/,'')||'/';
    header.querySelectorAll('.iw-links a').forEach(a=>{
      if(a.getAttribute('href')===path)a.setAttribute('aria-current','page');
    });
    const burger=header.querySelector('.iw-burger');
    if(burger)burger.addEventListener('click',()=>{
      const open=header.classList.toggle('iw-open');
      burger.setAttribute('aria-expanded',String(open));
      burger.textContent=open?'×':'☰';
    });
    const toggle=header.querySelector('.iw-service-toggle');
    if(toggle)toggle.addEventListener('click',()=>{
      const li=toggle.closest('.iw-service');
      const open=li.classList.toggle('iw-expanded');
      toggle.setAttribute('aria-expanded',String(open));
    });
    header.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
      header.classList.remove('iw-open');
      if(burger){burger.setAttribute('aria-expanded','false');burger.textContent='☰';}
    }));
  }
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