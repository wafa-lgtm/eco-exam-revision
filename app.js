{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='econoKit1';
let S={box:{},mock:{},best:0};
try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)S=Object.assign(S,j)}catch(e){}
S.stars=S.stars||{};S.lang=S.lang||'en';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const li=()=>S.lang==='fr'?1:0;
const L=p=>Array.isArray(p)?p[li()]:p;
const T=(en,fr)=>li()?fr:en;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const chName=c=>[T('Digital economy','Économie numérique'),T('Algeria','Algérie'),T('Strategic monitoring','Veille stratégique')][c-1];
let cleanup=[];
function confetti(){for(let i=0;i<70;i++){const d=document.createElement('i');d.className='conf';d.style.cssText=`left:${Math.random()*100}vw;background:${['#d81e14','#1f4fd8','#08a35a','#e6a400'][i%4]};animation-delay:${Math.random()*.6}s`;document.body.append(d);setTimeout(()=>d.remove(),2600)}}

/* ---------- home: the course as a tracked delivery ---------- */
const PARCEL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6.5v11L12 22l9-4.5v-11z" fill="#ffc530" stroke="#13234b" stroke-width="1.6" stroke-linejoin="round"/><path d="m3 6.5 9 4.5 9-4.5M12 11v11M7.5 4.3l9 4.5" fill="none" stroke="#13234b" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function home(){
 const done=LESSONS.filter(l=>S.stars[l.id]).length,next=LESSONS.find(l=>!S.stars[l.id]),ni=LESSONS.indexOf(next);
 const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
 app.innerHTML=`<section class="hero"><div class="lead"><h1>${T('Track your revision all the way to exam day','Suis tes révisions jusqu\'au jour de l\'examen')}</h1>
 <p>${T(LESSONS.length+' short stops built from the slides, the handouts, the revision guide and the class recordings. Each one explains, then makes you use it.',LESSONS.length+' étapes courtes tirées du cours, des supports, du résumé de révision et des enregistrements. Chacune explique, puis te fait pratiquer.')}</p>
 <p><b>${T('The teacher said: the paper is in French and English, and you can answer in Arabic, French or English. The syllabus says the exam is 100% of the module mark.','L\'enseignant a dit : sujet en français et en anglais, réponses en arabe, français ou anglais. Selon le programme, l\'examen compte pour 100 % de la note.')}</b></p></div>
 <aside class="slip"><p class="count"><b>${done}</b> ${T('of','sur')} ${LESSONS.length} ${T('stops reached','étapes atteintes')}</p>
 <div class="ticks" role="img" aria-label="${done}/${LESSONS.length}">${LESSONS.map(l=>`<i class="${S.stars[l.id]?'on':''}"></i>`).join('')}</div>
 <p>${next?`${T('Next stop','Prochaine étape')}: <b>${esc(L(next.t))}</b>`:`<b>${T('Every stop reached. Time for a mock exam.','Toutes les étapes sont faites. Passe un examen blanc.')}</b>`}</p>
 <a class="go" href="#${next?'lesson-'+(ni+1):'exam'}">${next?(done?T('Continue','Continuer'):T('Start lesson 1','Commencer la leçon 1')):T('Open mock exams','Ouvrir les examens blancs')}</a></aside></section>
 <div class="cols"><ol class="route">${LESSONS.map((l,i)=>{const st=S.stars[l.id]||0;return `<li class="c${l.c}${st?' done':''}${l===next?' next':''}"><a href="#lesson-${i+1}"><span class="dot">${l===next?PARCEL:i+1}</span><span class="txt"><b>${esc(L(l.t))}</b><span class="small">${chName(l.c)}</span></span><span class="stars" aria-label="${st}/3">${stars(st)}</span></a></li>`}).join('')}
 <li class="end"><a href="#exam"><span class="dot">/20</span><span class="txt"><b>${T('Destination: mock exams','Destination : examens blancs')}</b><span class="small">${T('4 papers, marked out of 20','4 sujets notés sur 20')}</span></span></a></li></ol>
 <aside class="side"><h2>${T('How to use it','Mode d\'emploi')}</h2><p>${T('Do the stops in order. Then drill in Practise, and finish with a mock exam.','Fais les étapes dans l\'ordre. Puis entraîne-toi, et termine par un examen blanc.')}</p>
 <p>${T('Three stars means at least 90% right on the first try.','Trois étoiles : au moins 90 % de réussite du premier coup.')}</p>
 <p>${T('Replay a stop the next day and again the day before the exam. Spacing is what makes it stick.','Rejoue une étape le lendemain, puis la veille de l\'examen. L\'espacement fait retenir.')}</p>
 <ul class="legend">${[1,2,3].map(c=>`<li class="c${c}">${chName(c)}</li>`).join('')}</ul></aside></div>`;
}

/* ---------- step renderers: each calls done(ok) once ---------- */
const R={
 teach(el,s){el.innerHTML=`<h2>${L(s.h)}</h2><ul class="bul">${s.b.map((b,i)=>`<li style="animation-delay:${i*.09}s">${L(b)}</li>`).join('')}</ul>${s.m?`<div class="mnem">🧠 ${L(s.m)}</div>`:''}`;return null},
 said(el,s){el.innerHTML=`<h2>${L(s.h)}</h2><p class="src">${T('Said in the recordings','Dit dans les enregistrements')}: ${esc(s.src)}</p><div class="said"><ul class="bul">${s.b.map(b=>`<li>${L(b)}</li>`).join('')}</ul></div>`;return null},
 flip(el,s,done){el.innerHTML=`<h2>${L(s.h)}</h2><div class="tiles">${s.c.map(c=>`<button class="tile" aria-pressed="false"><span><span class="f">${L(c[0])}</span><span class="k">${L(c[1])}</span></span></button>`).join('')}</div>`;
  const seen=new Set();$$('.tile',el).forEach((t,i)=>t.onclick=()=>{t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!=='true');seen.add(i);if(seen.size===s.c.length)done(null)});return 'wait'},
 q(el,s,done){const idx=shuffle(s.o.map((_,i)=>i));el.innerHTML=`<h2>${L(s.q)}</h2><div class="opts">${idx.map(i=>`<button data-i="${i}">${L(s.o[i])}</button>`).join('')}</div>`;
  $$('.opts button',el).forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===s.a;$$('.opts button',el).forEach(x=>{x.disabled=true;if(+x.dataset.i===s.a)x.classList.add('ok')});if(!ok)b.classList.add('no');done(ok,L(s.x))});return 'wait'},
 sort(el,s,done){let left=shuffle(s.it),sel=0,miss=0;
  el.innerHTML=`<h2>${L(s.q)}</h2><p class="small">${T('Tap the right box.','Touche la bonne case.')} <b class="rest"></b></p><div class="chips"></div><div class="bins">${s.bins.map((b,i)=>`<div class="bin"><button data-b="${i}">${L(b)}</button></div>`).join('')}</div>`;
  const chips=$('.chips',el);
  const draw=()=>{sel=0;chips.innerHTML=left.length?`<button class="sel pop">${L(left[0][0])}</button>`:'';$('.rest',el).textContent=left.length?`${s.it.length-left.length+1} / ${s.it.length}`:''};
  $$('.bin>button',el).forEach(b=>b.onclick=()=>{const it=left[sel];if(!it)return;if(+b.dataset.b===it[1]){b.parentNode.insertAdjacentHTML('beforeend',`<div class="pop">${L(it[0])}</div>`);left.splice(sel,1);sel=0;draw();if(!left.length)done(miss===0,miss?T(`Finished with ${miss} slip(s). You'll see it again.`,`Terminé avec ${miss} erreur(s). Tu le reverras.`):'')}else{miss++;const c=$('button',chips);c.classList.remove('pop','shake');void c.offsetWidth;c.classList.add('shake','no')}});
  draw();return 'wait'},
 order(el,s,done){let pos=0,miss=0;const mix=shuffle(s.it.map((_,i)=>i));
  el.innerHTML=`<h2>${L(s.q)}</h2><ol class="slots"></ol><div class="chips">${mix.map(i=>`<button data-i="${i}">${L(s.it[i])}</button>`).join('')}</div>`;
  $$('.chips button',el).forEach(b=>b.onclick=()=>{if(+b.dataset.i===pos){$('.slots',el).insertAdjacentHTML('beforeend',`<li>${L(s.it[pos])}</li>`);b.remove();pos++;if(pos===s.it.length)done(miss<2,miss?'':T('Perfect order.','Ordre parfait.'))}else{miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});return 'wait'},
 recall(el,s,done){const got=s.it.map(()=>0);let over=false;
  el.innerHTML=`<h2>${L(s.q)}</h2><p class="small">${T('Type one, press Enter. English or French both count.','Écris-en un, puis Entrée. Anglais ou français acceptés.')}</p><div class="blanks">${s.it.map(()=>'<div>?</div>').join('')}</div><form><input type="text" autocomplete="off" aria-label="${T('Your answer','Ta réponse')}"></form><div class="row"><button class="hint">${T('Hint','Indice')}</button><button class="give">${T('Show the rest','Montrer le reste')}</button></div>`;
  const boxes=$$('.blanks div',el),inp=$('input',el);let hints=0;
  const end=()=>{if(over)return;over=true;const n=got.filter(Boolean).length;s.it.forEach((x,i)=>{if(!got[i]){boxes[i].textContent=L(x[0]);boxes[i].className='miss'}});inp.disabled=true;$$('.row button',el).forEach(b=>b.disabled=true);done(n===s.it.length&&hints<2,`${n} / ${s.it.length}`)};
  $('form',el).onsubmit=e=>{e.preventDefault();const v=norm(inp.value.trim());if(v.length<2)return;let hit=false;
   let ord=s.it.map((_,i)=>i);const ex=ord.find(i=>!got[i]&&s.it[i][0].some(t=>norm(t)===v));if(ex!==undefined)ord=[ex];
   for(const i of ord){if(got[i])continue;if(ex!==undefined||new RegExp(s.it[i][1]).test(v)){got[i]=1;hit=true;boxes[i].textContent=L(s.it[i][0]);boxes[i].className='got';break}}
   if(hit)inp.value='';else{inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake')}
   if(got.every(Boolean))end()};
  $('.hint',el).onclick=()=>{const i=got.indexOf(0);if(i<0)return;hints++;boxes[i].textContent=L(s.it[i][0]).slice(0,3)+'…';inp.focus()};
  $('.give',el).onclick=end;return 'wait'}
};

/* ---------- lesson player ---------- */
function lesson(n){
 const l=LESSONS[n-1];if(!l)return home();
 const queue=l.steps.map(s=>({s,retry:false}));let at=0,first=0,right=0;
 app.innerHTML=`<div class="top c${l.c}"><a href="#learn" aria-label="${T('Close lesson','Fermer la leçon')}">×</a><div class="track"><span class="name">${esc(L(l.t))}</span><div class="prog"><i style="width:0"></i></div></div></div><div class="card stage c${l.c}"></div><div class="fbh"></div><div class="row"><button class="back">${T('Back','Retour')}</button><button class="pri next" style="margin-left:auto">${T('Continue','Continuer')}</button></div>`;
 const stage=$('.stage',app),next=$('.next',app),fbh=$('.fbh',app),back=$('.back',app);
 const show=()=>{
  if(at>=queue.length)return finish();
  const {s,retry}=queue[at];$('.prog i',app).style.width=at/queue.length*100+'%';
  stage.classList.remove('enter');void stage.offsetWidth;stage.classList.add('enter');fbh.innerHTML='';back.disabled=at===0;
  const el=document.createElement('div');stage.innerHTML=retry?`<p class="retry">${T('Second chance','Deuxième chance')}</p>`:'';stage.append(el);
  let answered=false;
  const done=(ok,msg)=>{if(answered)return;answered=true;next.disabled=false;
   if(ok===null)return;
   if(!retry&&!queue[at].counted){queue[at].counted=true;first++;if(ok)right++}
   if(!ok&&!retry&&!queue[at].requeued){queue[at].requeued=true;queue.push({s,retry:true})}
   fbh.innerHTML=`<div class="fb ${ok?'ok':'no'} pop">${ok?'✔ '+T('Yes!','Oui !'):'✘ '+T('Not yet.','Pas encore.')} ${msg||''}</div>`;next.focus({preventScroll:true})};
  next.disabled=R[s.k](el,s,done)==='wait';
  scrollTo(0,0);
 };
 const finish=()=>{const r=first?right/first:1,st=r>=.9?3:r>=.7?2:1;S.stars[l.id]=Math.max(st,S.stars[l.id]||0);save();confetti();
  app.innerHTML=`<div class="card enter" style="text-align:center"><h2>${T('Lesson complete','Leçon terminée')}</h2><div class="stars" style="font-size:56px">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div><p>${right} / ${first} ${T('right first time','réussis du premier coup')}</p><p class="small">${st<3?T('Replay it tomorrow to earn 3 stars. Spacing is what makes it stick.','Rejoue-la demain pour 3 étoiles. L\'espacement fait retenir.'):T('Excellent. Come back to it the day before the exam.','Excellent. Reviens-y la veille de l\'examen.')}</p>
  <div class="row" style="justify-content:center"><button class="again">${T('Replay','Rejouer')}</button>${LESSONS[n]?`<button class="pri go">${T('Next lesson','Leçon suivante')}</button>`:`<button class="pri ex">${T('Take a mock exam','Faire un examen blanc')}</button>`}</div></div>`;
  $('.again',app).onclick=()=>lesson(n);const g=$('.go',app);if(g)g.onclick=()=>location.hash='lesson-'+(n+1);const x=$('.ex',app);if(x)x.onclick=()=>location.hash='exam'};
 next.onclick=()=>{at++;show()};back.onclick=()=>{if(at>0){at--;show()}};
 show();
}

/* ---------- practice ---------- */
let pmode='cards',filt=0;
function practice(){
 const modes=[['cards',T('Flashcards','Cartes')],['recall',T('Write the lists','Réciter les listes')],['match',T('Match definitions','Relier les définitions')],['light',T('Lightning round','Questions éclair')]];
 app.innerHTML=`<div class="modes">${modes.map(m=>`<button data-m="${m[0]}" aria-pressed="${m[0]===pmode}">${m[1]}</button>`).join('')}</div><div id="ph"></div>`;
 $$('.modes button',app).forEach(b=>b.onclick=()=>{pmode=b.dataset.m;practice()});
 ({cards,recall:recallDrill,match,light})[pmode]($('#ph'));
}
const bx=i=>S.box[i]||1;
function cards(el){
 let cur=-1;
 const draw=()=>{const pool=F.map((f,i)=>i).filter(i=>!filt||F[i][0]===filt),w=pool.map(i=>({1:6,2:3,3:1})[bx(i)]);
  let r=Math.random()*w.reduce((a,b)=>a+b,0),pick=pool[0];for(let k=0;k<pool.length;k++){r-=w[k];if(r<=0&&pool[k]!==cur){pick=pool[k];break}}cur=pick;
  const f=F[cur],n=[0,0,0,0];F.forEach((x,i)=>n[bx(i)]++);
  el.innerHTML=`<p class="small">${T('Learning','À apprendre')}: <b>${n[1]}</b> · ${T('Almost','Presque')}: <b>${n[2]}</b> · ${T('Mastered','Maîtrisées')}: <b>${n[3]}</b> / ${F.length}</p>
  <button class="tile flash c${f[0]} enter" aria-pressed="false"><span><span class="f"><span><small class="small">${chName(f[0])}. ${T('Tap to flip.','Touche pour retourner.')}</small><br>${esc(li()?f[3]:f[1])}</span></span><span class="k">${esc(li()?f[4]:f[2])}</span></span></button>
  <div class="row"><button data-r="1">✘ ${T('Again','Encore')}</button><button data-r="2">~ ${T('Almost','Presque')}</button><button data-r="3" class="pri">✔ ${T('Knew it','Je savais')}</button><button class="filt" style="margin-left:auto">${filt?chName(filt):T('All chapters','Tous les chapitres')}</button></div>`;
  const c=$('.flash',el);c.onclick=()=>c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');
  $$('[data-r]',el).forEach(b=>b.onclick=()=>{S.box[cur]=+b.dataset.r;save();draw()});
  $('.filt',el).onclick=()=>{filt=(filt+1)%4;draw()}};
 draw();
}
function recallDrill(el){
 const all=LESSONS.flatMap(l=>l.steps.filter(s=>s.k==='recall').map(s=>({s,c:l.c})));
 el.innerHTML=`<p class="small">${T('The list questions, where marks are won or lost. Pick one.','Les questions à listes, là où les points se jouent. Choisis-en une.')}</p><div class="opts">${all.map((x,i)=>`<button data-i="${i}">${L(x.s.q)}</button>`).join('')}</div>`;
 $$('[data-i]',el).forEach(b=>b.onclick=()=>{const x=all[+b.dataset.i];el.innerHTML=`<div class="card stage c${x.c} enter"><div></div></div><div class="fbh"></div><div class="row"><button class="bk">${T('Other lists','Autres listes')}</button></div>`;
  R.recall($('.stage>div',el),x.s,(ok,msg)=>{$('.fbh',el).innerHTML=`<div class="fb ${ok?'ok':'no'} pop">${ok?'✔':'✘'} ${msg}</div>`;if(ok)confetti()});$('.bk',el).onclick=()=>recallDrill(el);$('input',el).focus()});
}
function match(el){
 const set=shuffle(DEFS.map((d,i)=>i)).slice(0,6);let sel=null,n=0,miss=0;const t0=Date.now();
 el.innerHTML=`<p class="small">${T('Tap a term, then its definition. These are the revision guide\'s « memorise for the exam » items.','Touche un terme, puis sa définition. Ce sont les « notions à mémoriser » du résumé.')}${S.matchBest?` ${T('Best time','Record')}: <b>${S.matchBest}s</b>`:''}</p><div class="match"><div>${set.map(i=>`<button data-t="${i}">${L(DEFS[i][0])}</button>`).join('')}</div><div>${shuffle(set).map(i=>`<button data-d="${i}">${L(DEFS[i][1])}</button>`).join('')}</div></div><div class="fbh"></div>`;
 $$('[data-t]',el).forEach(b=>b.onclick=()=>{$$('[data-t]',el).forEach(x=>x.classList.remove('sel'));sel=b;b.classList.add('sel')});
 $$('[data-d]',el).forEach(b=>b.onclick=()=>{if(!sel)return;if(sel.dataset.t===b.dataset.d){[sel,b].forEach(x=>{x.disabled=true;x.classList.remove('sel');x.classList.add('ok')});sel=null;if(++n===set.length){const s=Math.round((Date.now()-t0)/1000);if(!miss&&(!S.matchBest||s<S.matchBest)){S.matchBest=s;save()}confetti();$('.fbh',el).innerHTML=`<div class="fb ok">${s}s · ${miss} ${T('mistake(s)','erreur(s)')}</div><div class="row"><button class="pri">${T('Play again','Rejouer')}</button></div>`;$('.fbh button',el).onclick=()=>match(el)}}else{miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
}
function light(el){
 let order=shuffle(Q.map((_,i)=>i)),k=0,streak=0;
 const draw=()=>{if(k>=order.length){order=shuffle(order);k=0}const x=Q[order[k]];
  el.innerHTML=`<p><b>${T('Streak','Série')} ${streak}</b> · ${T('Best','Record')} ${S.best||0}</p><div class="card stage c${x.c} enter"><h3>${esc(li()?x.fr:x.en)}</h3><div class="opts">${shuffle(x.o.map((_,i)=>i)).map(i=>`<button data-i="${i}">${esc(li()?x.o[i]:x.oe[i])}</button>`).join('')}</div></div><div class="fbh"></div><div class="row"><button class="pri nx" disabled style="margin-left:auto">${T('Next','Suivant')}</button></div>`;
  $$('.opts button',el).forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===x.a;streak=ok?streak+1:0;if(streak>(S.best||0)){S.best=streak;save()}$$('.opts button',el).forEach(y=>{y.disabled=true;if(+y.dataset.i===x.a)y.classList.add('ok')});if(!ok)b.classList.add('no');$('.fbh',el).innerHTML=`<div class="fb ${ok?'ok':'no'} pop">${ok?'✔':'✘'} ${esc(li()?x.xf:x.x)}</div>`;$('.nx',el).disabled=false;$('.nx',el).focus({preventScroll:true})});
  $('.nx',el).onclick=()=>{k++;draw()}};
 draw();
}

/* ---------- mock exams, one question per screen (saved data keeps the old ids) ---------- */
const ms=i=>S.mock[i]||(S.mock[i]={a:{},t:{},cf:{},k:{},rev:{},doneA:false});
const openOf=k=>({...O[k],k:li()?O[k].kf:O[k].k,m:li()?O[k].mf:O[k].m});
const items=i=>{const m=M[i];return [...m.q.map((qi,j)=>({id:`m${i}a${j}`,qi,part:'A'})),...m.o.map((k,j)=>({id:`m${i}b${j}`,o:openOf(k),part:'B'})),...(m.c?[{id:`m${i}c0`,o:{...C[m.c],k:li()?C[m.c].kf:C[m.c].k,m:li()?C[m.c].mf:C[m.c].m},part:'C'}]:[])]};
function mark(i){const m=M[i],st=ms(i),ptsA=m.c?6:4,it=items(i),ops=it.filter(x=>x.o),pOpen=ops.reduce((s,x)=>s+x.o.p,0);
 const nA=m.q.filter((qi,j)=>String(st.a[`m${i}a${j}`])===String(Q[qi].a)).length;
 let sc=nA/m.q.length*ptsA;ops.forEach(x=>{sc+=Math.min(1,(st.k[x.id]||[]).length/x.o.k.length)*x.o.p/pOpen*(20-ptsA)});
 return {sc:Math.round(sc*2)/2,nA,nQ:m.q.length}}
function examHome(){
 const names=[["Classic","Classique","Follows the slides. Take it cold first.","Suit le cours. À faire d'abord à froid."],["Algeria focus","Spécial Algérie","His favourite angle.","Son angle préféré."],["Veille focus","Spécial veille","Chapter 2 and the actors.","La veille et les acteurs."],["Hard mix","Mélange difficile","For the last day.","Pour le dernier jour."]];
 app.innerHTML=`<h1>${T('Mock exams, marked /20','Examens blancs, notés /20')}</h1><p class="small">${T('One question per screen. Part A marks itself; for B and C you write, reveal the model answer and tick what you wrote. The duration and layout are my guess, the teacher didn\'t give them.','Une question par écran. La partie A se corrige seule ; pour B et C, écris, affiche le corrigé et coche ce que tu as écrit. La durée et la forme sont mon estimation.')}</p>
 <div class="path">${M.map((m,i)=>`<a class="node c${[1,2,3,1][i]}" href="#mock-${i+1}"><i>${i+1}</i><span><b>${names[i][li()]}</b><span class="small">${names[i][2+li()]}</span><br><span>${S.mock[i]?.score!=null?S.mock[i].score+'/20':S.mock[i]&&Object.keys(S.mock[i].a||{}).length?T('in progress','en cours'):''}</span></span></a>`).join('')}</div>`;
}
function mock(i){
 if(!M[i])return examHome();
 const st=ms(i);let it=items(i),at=Math.min(st.at||0,it.length-1),left=st.left??5400;
 app.innerHTML=`<div class="top"><a href="#exam" aria-label="${T('Close','Fermer')}">×</a><div class="prog"><i></i></div><button class="tm timer" title="${T('Start or pause','Démarrer ou pause')}"></button></div><div class="dots">${it.map((x,n)=>`<button data-n="${n}">${n+1}</button>`).join('')}</div><div class="card mq"></div><div class="row"><button class="prev">${T('Previous','Précédent')}</button><button class="pri nx" style="margin-left:auto"></button></div><div class="row"><button class="reset">${T('Clear this mock','Effacer cet examen')}</button></div>`;
 const box=$('.mq',app),tm=$('.tm',app);let timer=0;
 const fmt=()=>{tm.textContent=(timer?'⏸ ':'▶ ')+`${left/3600|0}:${String(left%3600/60|0).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`};fmt();
 tm.onclick=()=>{if(timer){clearInterval(timer);timer=0}else timer=setInterval(()=>{left=Math.max(0,left-1);st.left=left;if(left%10===0)save();if(!left){clearInterval(timer);timer=0}fmt()},1000);fmt()};
 cleanup.push(()=>{clearInterval(timer);save()});
 const answered=x=>x.qi!=null?st.a[x.id]!=null:!!(st.rev[x.id]||st.t[x.id]);
 const dots=()=>{$$('.dots button',app).forEach((d,n)=>{d.classList.toggle('done',answered(it[n]));d.setAttribute('aria-current',n===at)});$('.prog i',app).style.width=it.filter(answered).length/it.length*100+'%'};
 const show=()=>{const x=it[at];st.at=at;box.classList.remove('enter');void box.offsetWidth;box.classList.add('enter');
  if(x.qi!=null){const q=Q[x.qi];box.innerHTML=`<div class="small">${T('Part A, multiple choice','Partie A, QCM')}</div><h3>${esc(q.fr)}</h3><p class="small"><i>${esc(q.en)}</i></p><div class="opts">${q.o.map((o,j)=>`<button data-j="${j}" class="${String(st.a[x.id])===String(j)?'sel':''}">${esc(li()?o:q.oe[j])}</button>`).join('')}</div>`;
   $$('.opts button',box).forEach(b=>b.onclick=()=>{st.a[x.id]=b.dataset.j;save();$$('.opts button',box).forEach(y=>y.classList.toggle('sel',y===b));dots()})}
  else{const o=x.o;box.innerHTML=`<div class="small">${x.part==='C'?T('Part C, case study','Partie C, étude de cas'):T('Part B, course question','Partie B, question de cours')} (${o.p} pts)</div><h3>${esc(o.fr)}</h3><p class="small"><i>${esc(o.en)}</i></p><textarea aria-label="${T('Your answer','Ta réponse')}" placeholder="${T('Write first, then reveal…','Écris d\'abord, puis affiche…')}">${esc(st.t[x.id]||'')}</textarea><div class="row"><button class="rev">${T('Reveal model answer','Afficher le corrigé')}</button></div><div class="model" hidden><div class="mnem">${esc(o.m)}</div><p><b>${T('Tick each point you wrote:','Coche chaque point écrit :')}</b></p>${o.k.map((k,j)=>`<label class="check"><input type="checkbox" data-k="${j}" ${(st.k[x.id]||[]).includes(j)?'checked':''}><span>${esc(k)}</span></label>`).join('')}</div>`;
   $('textarea',box).oninput=e=>{st.t[x.id]=e.target.value;save();dots()};
   const reveal=()=>{$('.model',box).hidden=false;$('.rev',box).hidden=true};if(st.rev[x.id])reveal();
   $('.rev',box).onclick=()=>{st.rev[x.id]=1;save();reveal();dots()};
   $$('[data-k]',box).forEach(c=>c.onchange=()=>{st.k[x.id]=$$('[data-k]:checked',box).map(y=>+y.dataset.k);save()})}
  $('.prev',app).disabled=at===0;$('.nx',app).textContent=at===it.length-1?T('See my mark','Voir ma note'):T('Next','Suivant');dots();scrollTo(0,0)};
 const result=()=>{const missing=it.filter(x=>!answered(x)).length,r=mark(i);if(!missing){st.score=r.sc;st.doneA=true}save();if(r.sc>=14&&!missing)confetti();
  box.innerHTML=`<div style="text-align:center"><div class="big">${r.sc}/20</div><p>${T('Part A','Partie A')}: ${r.nA}/${r.nQ}${missing?`, <b>${missing}</b> ${T('unanswered','sans réponse')}`:''}</p></div><h3>${T('To review','À revoir')}</h3>${it.filter(x=>x.qi!=null&&String(st.a[x.id])!==String(Q[x.qi].a)).map(x=>`<p><b>${esc(li()?Q[x.qi].fr:Q[x.qi].en)}</b><br>✔ ${esc(li()?Q[x.qi].o[Q[x.qi].a]:Q[x.qi].oe[Q[x.qi].a])}</p>`).join('')||`<p>${T('No mistakes in Part A.','Aucune erreur en partie A.')}</p>`}`};
 $$('.dots button',app).forEach(d=>d.onclick=()=>{at=+d.dataset.n;show()});
 $('.prev',app).onclick=()=>{if(at>0){at--;show()}};
 $('.nx',app).onclick=()=>{if(at<it.length-1){at++;show()}else result()};
 let armed=false;$('.reset',app).onclick=e=>{if(!armed){armed=true;e.target.textContent=T('Tap again to erase your answers','Touche encore pour effacer');return}delete S.mock[i];save();route()};
 show();
}

/* ---------- course sheet ---------- */
function sheet(){
 app.innerHTML=`<div class="sheet"><h1>${T('Course sheet','Fiche de cours')}</h1><p class="small">${T('Everything from the lessons on one page, for rereading.','Tout le contenu des leçons sur une page, pour relire.')}</p>
 <div class="card c1"><h2>${T('The one line to remember','La ligne à retenir')}</h2><p class="mnem"><b>${T('Digital economy = ICT + Internet + Data + Innovation + E-commerce','Économie numérique = TIC + Internet + Données + Innovation + Commerce électronique')}</b></p><p>${T('Main aim: make economic activities easier, improve productivity, open new business opportunities.','Objectif : faciliter les activités économiques, améliorer la productivité, développer de nouvelles opportunités.')}</p></div>
 <div class="card c1"><h2>${T('11 definitions to know by heart','11 définitions à savoir par cœur')}</h2><div class="defs">${DEFS.map(d=>`<div><b>${L(d[0])}</b><br>${L(d[1])}</div>`).join('')}</div></div>
 ${LESSONS.map((l,i)=>`<div class="card c${l.c}"><h2>${i+1}. ${esc(L(l.t))}</h2><p class="src">${chName(l.c)}</p>${l.steps.map(s=>s.k==='teach'||s.k==='said'?`<h3>${L(s.h)}</h3><ul>${s.b.map(b=>`<li>${L(b)}</li>`).join('')}</ul>${s.m?`<div class="mnem">🧠 ${L(s.m)}</div>`:''}`:s.k==='flip'?`<ul>${s.c.map(c=>`<li>${L(c[0])} → ${L(c[1])}</li>`).join('')}</ul>`:s.k==='recall'?`<h3>${L(s.q)}</h3><ul>${s.it.map(x=>`<li>${L(x[0])}</li>`).join('')}</ul>`:s.k==='order'?`<p><b>${s.it.map(L).join(' → ')}</b></p>`:'').join('')}</div>`).join('')}
 <div class="card c3"><h2>${T('Bonus: in the syllabus, not presented','Bonus : au programme, non présenté')}</h2><p class="small">${T('General knowledge, not taken from your documents. Read last.','Connaissances générales, absentes de tes documents. À lire en dernier.')}</p><ul>
 <li>${T('<b>E-contract and e-signature</b>: concluded at a distance; the signature identifies the signer and protects integrity, using a certificate from a trusted authority.','<b>Contrat et signature électroniques</b> : conclus à distance ; la signature identifie le signataire et garantit l\'intégrité grâce à un certificat.')}</li>
 <li>${T('<b>E-advertising</b>: e-mails, banners, social ads; prior consent and an unsubscribe link.','<b>Publicité électronique</b> : e-mails, bannières, réseaux ; consentement préalable et désinscription.')}</li>
 <li>${T('<b>Intellectual property</b>: copyright, trademarks, patents, domain names.','<b>Propriété intellectuelle</b> : droit d\'auteur, marques, brevets, noms de domaine.')}</li>
 <li>${T('<b>E-reputation and curation</b>: watch what is said about a brand; select and share the best content (Mention, TweetDeck).','<b>E-réputation et curation</b> : surveiller ce qu\'on dit d\'une marque ; sélectionner et partager (Mention, TweetDeck).')}</li></ul></div></div>`;
}

/* ---------- router ---------- */
function route(){
 cleanup.forEach(f=>f());cleanup=[];
 const h=location.hash.slice(1)||'learn',[name,n]=h.split('-');
 const v={learn:'learn',lesson:'learn',practice:'practice',exam:'exam',mock:'exam',sheet:'sheet'}[name]||'learn';
 const labels={learn:T('Learn','Apprendre'),practice:T('Practise','S\'entraîner'),exam:T('Exam','Examen'),sheet:T('Sheet','Fiche')};
 $$('.bar nav a').forEach(a=>{a.textContent=labels[a.dataset.v];a.setAttribute('aria-current',a.dataset.v===v?'page':'false')});
 $('#lang').textContent=li()?'FR → EN':'EN → FR';document.documentElement.lang=li()?'fr':'en';
 if(name==='lesson')lesson(+n);else if(name==='mock')mock(n-1);else if(v==='practice')practice();else if(v==='exam')examHome();else if(v==='sheet')sheet();else home();
 scrollTo(0,0);
}
$('#lang').onclick=()=>{S.lang=li()?'en':'fr';save();route()};
addEventListener('hashchange',route);
route();
}
