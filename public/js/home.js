const popular=['emi','bmi','age','scientific','currency','split-bill'];
document.querySelector('#popular-tools').innerHTML=popular.map(id=>toolCard(tools.find(t=>t.id===id))).join('');
document.querySelector('#all-tool-grid').innerHTML=tools.map(toolCard).join('');
const search=document.querySelector('#tool-search'), results=document.querySelector('#search-results');
search.addEventListener('input',()=>{const q=search.value.toLowerCase().trim();results.innerHTML=q?tools.filter(t=>(t.name+t.cat).toLowerCase().includes(q)).map(t=>`<a href="/tools/${t.id}">${t.icon} &nbsp;${t.name}</a>`).join('')||'<a>No tool found — try another phrase.</a>':''});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))results.innerHTML=''});
const recent=JSON.parse(localStorage.getItem('calcly-recent')||'[]');
if(recent.length){document.querySelector('#recent-section').hidden=false;document.querySelector('#recent-tools').innerHTML=recent.slice(0,3).map(id=>toolCard(tools.find(t=>t.id===id))).join('')}
document.querySelector('.menu-btn')?.addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
