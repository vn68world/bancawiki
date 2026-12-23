async function mount(selector,url){
  const host=document.querySelector(selector);
  if(!host || host.hasAttribute('data-static'))return;
  try{
    const response=await fetch(url);
    if(response.ok){
      const markup=await response.text();
      if(!host.querySelector(".blog[open]") && host.innerHTML.trim()!==markup.trim())host.innerHTML=markup;
    }
  }catch(_){/* Keep embedded components when file preview blocks fetch. */}
  const pageKey=pathname=>{
    const segment=decodeURIComponent(pathname).replace(/\/+$/,'').split('/').pop()||'';
    const key=segment.replace(/\.html$/i,'').toLowerCase();
    return key==='index'?'':key;
  };
  const current=pageKey(location.pathname);
  host.querySelectorAll('nav a[href]').forEach(link=>{
    if(pageKey(new URL(link.href,location.href).pathname)===current){
      link.setAttribute('aria-current','page');
      const menu=link.closest('nav');
      if(menu.scrollWidth>menu.clientWidth){
        menu.scrollLeft=link.getBoundingClientRect().left-menu.getBoundingClientRect().left-(menu.clientWidth-link.offsetWidth)/2;
      }
    }
  });
}
document.addEventListener('DOMContentLoaded',()=>{
  mount('#site-header','templates/header.html');
  mount('#site-footer','templates/footer.html');
});

document.addEventListener('click',event=>{
  const blog=document.querySelector('.blog[open]');
  if(blog && (!blog.contains(event.target)||event.target.closest('a')))blog.open=false;
});
document.addEventListener('keydown',event=>{
  const blog=document.querySelector('.blog[open]');
  if(blog && event.key==='Escape'){
    blog.open=false;
    blog.querySelector('summary').focus();
  }
});
document.addEventListener('focusin',event=>{
  const blog=document.querySelector('.blog[open]');
  if(blog && !blog.contains(event.target))blog.open=false;
});
