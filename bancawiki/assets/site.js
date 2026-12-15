async function mount(selector,url){
  const host=document.querySelector(selector);
  if(!host)return;
  try{
    const response=await fetch(url);
    if(response.ok)host.innerHTML=await response.text();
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
document.addEventListener('click',event=>{
  const button=event.target.closest('.menu-toggle');
  if(!button)return;
  const menu=document.getElementById(button.getAttribute('aria-controls'));
  const open=button.getAttribute('aria-expanded')!=='true';
  button.setAttribute('aria-expanded',String(open));
  button.setAttribute('aria-label',open?'Đóng menu':'Mở menu');
  menu?.classList.toggle('is-open',open);
});
document.addEventListener('DOMContentLoaded',()=>{
  mount('#site-header','templates/header.html');
  mount('#site-footer','templates/footer.html');
});
