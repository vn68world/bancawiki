// Category cards are the source of truth for the latest Blog posts.
(async function showRecentPosts(){
  const list=document.querySelector('.blog-recent ul');
  if(!list || location.protocol==='file:')return;
  const categories=document.querySelectorAll('.blog-links a');
  const pages=await Promise.allSettled([...categories].map(async link=>{
    const response=await fetch(link.href);
    if(!response.ok)throw new Error(response.status);
    const page=new DOMParser().parseFromString(await response.text(),'text/html');
    return [...page.querySelectorAll('.post-grid .post-preview[href]')];
  }));
  const posts=new Map();
  const key=path=>path.replace(/\/$|\.html$/,'');
  for(const page of pages){
    if(page.status!=='fulfilled')return; // Keep the embedded list on incomplete loads.
    for(const card of page.value){
      const url=new URL(card.getAttribute('href'),location.href);
      const date=Date.parse(card.querySelector('time')?.dateTime);
      const title=card.querySelector('h2')?.textContent.trim();
      if(!title || !Number.isFinite(date) || url.origin!==location.origin)continue;
      const path=key(url.pathname);
      const cover=card.querySelector('img')?.getAttribute('src');
      if(!posts.has(path)||posts.get(path).date<date)posts.set(path,{path,title,date,cover});
    }
  }
  if(!posts.size)return;
  const latest=[...posts.values()].sort((a,b)=>b.date-a.date).slice(0,10);
  list.replaceChildren(...latest.map(({path,title,cover})=>{
    const item=document.createElement('li');
    const link=document.createElement('a');
    link.href=path;
    if(cover){
      const image=new Image(800,400);
      image.alt='';
      image.loading='lazy';
      image.decoding='async';
      image.onerror=()=>image.remove();
      image.src=cover;
      link.append(image);
    }
    link.append(title);
    if(path===key(location.pathname))link.setAttribute('aria-current','page');
    item.append(link);
    return item;
  }));
})();
