async function mount(selector,url){
  const host=document.querySelector(selector);
  if(!host || host.hasAttribute('data-static'))return;
  try{
    const response=await fetch(url);
    if(response.ok){
      const markup=await response.text();
      if(!host.querySelector('.menu-toggle[aria-expanded="true"]'))host.innerHTML=markup;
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
    }
  });
}
function setMenu(open){
  const button=document.querySelector('.menu-toggle');
  if(!button)return;
  const menu=document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded',String(open));
  button.setAttribute('aria-label',open?'Đóng menu':'Mở menu');
  menu?.classList.toggle('is-open',open);
}
document.addEventListener('click',event=>{
  const button=event.target.closest('.menu-toggle');
  if(button)setMenu(button.getAttribute('aria-expanded')!=='true');
  else if(!event.target.closest('.menu') || event.target.closest('.menu a'))setMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && document.querySelector('.menu.is-open')){
    setMenu(false);
    document.querySelector('.menu-toggle').focus();
  }
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('.menu-toggle,.menu'))setMenu(false);
});
matchMedia('(max-width:920px)').addEventListener('change',()=>setMenu(false));
document.addEventListener('DOMContentLoaded',()=>{
  mount('#site-header','templates/header.html');
  mount('#site-footer','templates/footer.html');
});
