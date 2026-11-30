/* 처음 방문자용 대표 주제 바로가기: 런타임에 데이터에서 3개를 고른다. */
(()=>{try{
 const data=window.LIBRARY_DATA,org=data&&(data.organization||window.LIBRARY_ORGANIZATION);
 const intro=document.querySelector('section.intro');if(!data||!org||!Array.isArray(org.topics)||!intro)return;
 const byId=new Map(data.entries.map(r=>[r.id,r])),attrs=org.attributes||{};
 const pairCount=ids=>ids.reduce((n,id)=>n+((byId.get(id)?.pairs)||[]).filter(p=>p&&p.before&&p.after).length,0);
 const category=ids=>{const c={};ids.forEach(id=>{const k=attrs[id]?.category;if(k)c[k]=(c[k]||0)+1;});return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'';};
 const ranked=org.topics.map(g=>{const ids=(g.members||[]).filter(id=>byId.has(id));
  const rounds=(g.rounds||[]).filter(r=>(r.ids||[]).every(id=>byId.has(id))).length;
  return{id:g.id,title:g.title||'',rounds,pairs:pairCount(ids),cat:category(ids)};})
  .filter(t=>t.pairs>0).sort((a,b)=>b.rounds-a.rounds||b.pairs-a.pairs);
 const pick=[],cats=new Set();
 for(const t of ranked){if(pick.length>=3)break;if(!cats.has(t.cat)){pick.push(t);cats.add(t.cat);}}
 for(const t of ranked){if(pick.length>=3)break;if(!pick.includes(t))pick.push(t);}
 if(!pick.length)return;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cut=s=>s.length>28?s.slice(0,27)+'…':s;
 const box=document.createElement('div');box.className='intro-featured';
 box.innerHTML='<span class="intro-featured-label">처음이라면 여기부터</span>'+pick.map(t=>`<button type="button" data-topic="${esc(t.id)}" title="${esc(t.title)}">${esc(cut(t.title))}<small>${t.rounds}회차 · 전후 화면 ${t.pairs}쌍</small></button>`).join('');
 const guide=intro.querySelector('.intro-guide');
 if(guide)guide.insertAdjacentElement('afterend',box);else intro.appendChild(box);
}catch(e){}})();
