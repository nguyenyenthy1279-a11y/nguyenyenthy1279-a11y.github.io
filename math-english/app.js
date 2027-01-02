
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const inFrame=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- state ---------- */
const S={accent:'en-US',rate:0.9,voice:'',gap:1.6,grade:'8',lesson:'8-25'};
let P={},STAR={},SND={};
try{Object.assign(S,JSON.parse(localStorage.getItem('mec-set')||'{}'))}catch(e){}
try{P=JSON.parse(localStorage.getItem('mec-prog')||'{}')}catch(e){}
try{STAR=JSON.parse(localStorage.getItem('mec-star')||'{}')}catch(e){}
try{SND=JSON.parse(localStorage.getItem('mec-snd')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('mec-set',JSON.stringify(S));localStorage.setItem('mec-prog',JSON.stringify(P));localStorage.setItem('mec-star',JSON.stringify(STAR));localStorage.setItem('mec-snd',JSON.stringify(SND))}catch(e){}};

/* ---------- items ---------- */
const ITEMS={};
const add=it=>{ITEMS[it.id]=it;return it};
const topicVocab=VOCAB.map(([t,en,ipa,vi,ex])=>add({id:'v:'+slug(en),kind:'v',t,en,say:en,ipa,vi,ex}));
const exItems={};topicVocab.forEach(v=>{if(v.ex)exItems[v.id]=add({id:'e:'+slug(v.ex),kind:'e',en:v.ex,say:v.ex,vi:'Ví dụ: '+v.en})});
const sym=SYM.map(([t,ex,say])=>add({id:'s:'+slug(say),kind:'s',t,en:ex,say,vi:''}));
const lesson=[];LESSON.forEach(([st,arr],si)=>arr.forEach(([en,vi])=>lesson.push(add({id:'l:'+slug(en),kind:'l',t:st,si,en,say:en,vi}))));
const sndItems=SOUNDS.map(s=>add({id:'p:'+s.k,kind:'p',en:s.sent,say:s.sent,vi:'Câu luyện '+s.name.split(' – ')[0],snd:s}));
let LESSONS=[],LIDX={},clsTopics=[],cls=[];

/* ---------- speech out ---------- */
const synth=window.speechSynthesis;
let voices=[],ctts=null,cdict=null;
function loadVoices(){if(!synth)return;voices=synth.getVoices().filter(v=>/^en/i.test(v.lang));fillVoices()}
if(synth){loadVoices();synth.onvoiceschanged=loadVoices}
function pickVoice(){
  const v=voices.find(v=>v.voiceURI===S.voice);if(v)return v;
  const pref=voices.filter(v=>v.lang.replace('_','-').toLowerCase().startsWith(S.accent.toLowerCase()));
  const pool=pref.length?pref:voices;
  return pool.find(v=>/google|natural|enhanced|premium|samantha|daniel|aria|jenny|libby|sonia/i.test(v.name))||pool[0];
}
const estMs=(t,r)=>t.split(/\s+/).length*60000/(150*(r||S.rate))+600;
let speakTok=0;
function speak(text,rate){
  rate=rate||S.rate;const tok=++speakTok;
  return new Promise(res=>{
    let done=false;const fin=()=>{if(!done){done=true;res()}};
    setTimeout(fin,estMs(text,rate)*1.6+2500);
    if(synth&&(voices.length||!ctts)){
      synth.cancel();
      const u=new SpeechSynthesisUtterance(text);const v=pickVoice();
      if(v){u.voice=v;u.lang=v.lang}else u.lang=S.accent;
      u.rate=rate;u.onend=fin;u.onerror=fin;
      setTimeout(()=>{if(tok===speakTok)synth.speak(u)},40);
    }else if(ctts){
      ctts.speak(text,{rate:Math.max(.7,Math.min(1.5,rate)),language:'en'}).then(fin,e=>{fin();if(e&&e.code==='rate_limited')toast('Đợi vài giây rồi bấm lại nhé')});
    }else{toast('Thiết bị này chưa có giọng đọc tiếng Anh');fin()}
  });
}
function stopSpeak(){speakTok++;try{synth&&synth.cancel()}catch(e){}try{ctts&&ctts.stop()}catch(e){}}
const sayWord=w=>speak(String(w).replace(/[^\w'’\- ]/g,''),Math.min(S.rate,0.85));

/* ---------- speech in ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let micMode=null;
function setMic(){micMode=cdict?'claude':(SR&&!inFrame?'native':null);micInfo()}
let L0=null,listening=null,curRec=null;
function setupDict(d){
  d.onPartial(({text})=>{if(L0){L0.part=text;L0.update((L0.final+' '+text).trim())}});
  d.onFinal(({text})=>{if(L0){L0.final=(L0.final+' '+text).trim();L0.part='';L0.update(L0.final);clearTimeout(L0.t);L0.t=setTimeout(()=>d.stop().catch(()=>{}),1300)}});
  d.onState(({state})=>{if(state==='idle'&&L0){const s=L0;L0=null;clearTimeout(s.t);s.done([(s.final+' '+(s.part||'')).trim()])}});
}
function nativeListen(update){
  return new Promise(res=>{
    let alts=[''];
    try{
      const r=new SR();curRec=r;r.lang=S.accent;r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
      r.onresult=e=>{
        const rs=Array.from(e.results);const pre=rs.slice(0,-1).map(x=>x[0].transcript).join(' ');
        const last=rs[rs.length-1];alts=Array.from(last).map(a=>(pre+' '+a.transcript).trim());update(alts[0]);
      };
      r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')toast('Hãy cho phép app dùng micro trong cài đặt trình duyệt');else if(e.error==='no-speech')toast('Chưa nghe thấy giọng – đọc to hơn nhé')};
      r.onend=()=>{curRec=null;res(alts)};
      r.start();
    }catch(e){res([''])}
  });
}
function stopListen(){if(micMode==='claude'&&cdict)cdict.stop().catch(()=>{});if(curRec)try{curRec.stop()}catch(e){}}

/* ---------- text normalising ---------- */
const O='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),T='  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function n2w(n){if(n<20)return O[n];if(n<100)return T[Math.floor(n/10)]+(n%10?' '+O[n%10]:'');if(n<1000)return O[Math.floor(n/100)]+' hundred'+(n%100?' '+n2w(n%100):'');if(n<1e6)return n2w(Math.floor(n/1000))+' thousand'+(n%1000?' '+n2w(n%1000):'');return String(n)}
const HOMO={ex:'x',axe:'x',why:'y',bee:'b',be:'b',see:'c',sea:'c',to:'two',too:'two',for:'four',won:'one',ate:'eight',dee:'d',okay:'ok',centre:'center',centimetres:'centimeters',metres:'meters'};
function toks(s){
  s=String(s).replace(/\b([A-Z]{2,4})\b/g,m=>m.split('').join(' ')).toLowerCase()
   .replace(/(\d+)\s*%/g,'$1 percent').replace(/(\d+)\.(\d+)/g,(m,a,b)=>a+' point '+b.split('').join(' '))
   .replace(/(\d)([a-z])/g,'$1 $2').replace(/\s[-−–]\s*(?=[a-z\d])/g,' minus ').replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/[×*]/g,' times ')
   .replace(/\d+/g,m=>n2w(+m)).replace(/[’‘']/g,'').replace(/[^a-z ]+/g,' ');
  return s.split(/\s+/).filter(Boolean).map(w=>HOMO[w]||w).join(' ').replace(/\bper cent\b/g,'percent').split(' ').filter(Boolean);
}

/* ---------- phoneme engine ---------- */
let DICT=null;const RAWK={};
const AV={AA:'ɑː',AE:'æ',AH:'ʌ',AO:'ɔː',AW:'aʊ',AY:'aɪ',EH:'e',ER:'ɜːr',EY:'eɪ',IH:'ɪ',IY:'iː',OW:'oʊ',OY:'ɔɪ',UH:'ʊ',UW:'uː'};
const AC={B:'b',CH:'tʃ',D:'d',DH:'ð',F:'f',G:'ɡ',HH:'h',JH:'dʒ',K:'k',L:'l',M:'m',N:'n',NG:'ŋ',P:'p',R:'r',S:'s',SH:'ʃ',T:'t',TH:'θ',V:'v',W:'w',Y:'j',Z:'z',ZH:'ʒ'};
const WEAKV=new Set(['AH','IH','EH','ER','UH','IY']);
function phon(w){
  let a=DICT&&DICT[w];
  if(!a&&DICT&&w.length>3&&w.endsWith('s')&&DICT[w.slice(0,-1)]){const b=DICT[w.slice(0,-1)];a=b+(/(P|T|K|F|TH)$/.test(b)?' S':/(S|Z|SH|ZH|CH|JH)$/.test(b)?' IH0 Z':' Z')}
  if(!a)return null;
  return a.split(' ').map(p=>{const b=p.replace(/\d/g,''),s=(p.match(/\d/)||[''])[0];let ipa=AV[b]||AC[b]||b;
    if(b==='AH'&&s==='0')ipa='ə';else if(b==='ER'&&s==='0')ipa='ər';else if(b==='IY'&&s==='0')ipa='i';
    return{b,s,ipa,v:b in AV}});
}
const same=(a,b)=>a.b===b.b||(a.v&&b.v&&a.s!=='1'&&b.s!=='1'&&WEAKV.has(a.b)&&WEAKV.has(b.b));
function align(A,B,eq,sub){
  const n=A.length,m=B.length,D=[];
  for(let i=0;i<=n;i++){D.push(new Array(m+1).fill(0));D[i][0]=i}
  for(let j=0;j<=m;j++)D[0][j]=j;
  const cost=(i,j)=>eq(A[i],B[j])?0:sub(A[i],B[j]);
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j-1]+cost(i-1,j-1),D[i-1][j]+1,D[i][j-1]+1);
  const ops=[];let i=n,j=m;
  while(i>0||j>0){
    if(i>0&&j>0&&Math.abs(D[i][j]-(D[i-1][j-1]+cost(i-1,j-1)))<1e-9){ops.push([i-1,j-1]);i--;j--}
    else if(i>0&&Math.abs(D[i][j]-(D[i-1][j]+1))<1e-9){ops.push([i-1,-1]);i--}
    else{ops.push([-1,j-1]);j--}
  }
  return ops.reverse();
}
function phDist(a,b){const ops=align(a,b,same,()=>1);let d=0;ops.forEach(([i,j])=>{if(i<0||j<0||!same(a[i],b[j]))d++});return d}
function wsim(a,b){const pa=phon(a),pb=phon(b);if(!pa||!pb)return a[0]===b[0]?0.3:0;return 1-phDist(pa,pb)/Math.max(pa.length,pb.length)}
const TIPMAP={TH:'th',DH:'dh',SH:'sh',ZH:'zh',CH:'ch',JH:'jh',R:'r',V:'v',AE:'ae',IY:'i',IH:'i',ER:'er',NG:'ng',EY:'diph',AY:'diph',OW:'diph',AW:'diph',OY:'diph'};
function tipKey(p,k,len,got){
  const last=k===len-1;
  if((p.b==='S'||p.b==='Z')&&last)return 'sz';
  if(p.b==='Z'&&!last)return 'z';
  if(p.b==='L'&&last)return 'l';
  if(p.b==='F'&&last)return 'f';
  if(TIPMAP[p.b])return TIPMAP[p.b];
  if(p.v&&p.s==='0')return 'schwa';
  if(['P','T','K'].includes(p.b)&&!last&&got&&['B','D','G'].includes(got.b))return 'asp';
  if(!p.v&&(last||!got))return 'final';
  return 'gen';
}
function analyze(target,heard){
  const words=target.split(/\s+/).filter(Boolean),Tk=[];
  words.forEach((w,i)=>toks(w).forEach(t=>Tk.push({t,wi:i,ph:phon(t)})));
  const H=toks(heard);
  const ops=align(Tk.map(x=>x.t),H,(a,b)=>a===b,(a,b)=>1.6-1.2*wsim(a,b));
  ops.forEach(([i,j],k)=>{if(i<0)return;const x=Tk[i];if(j<0)x.st='miss';else if(x.t===H[j])x.st='ok';else{x.st='sub';x.h=H[j];
    // a word heard as two words ("therefore" → "dare four"): join it with a neighbouring extra word
    let best=wsim(x.t,H[j]);
    [[k-1,-1],[k+1,1]].forEach(([n,d])=>{const o=ops[n];if(o&&o[0]<0){const hh=d<0?H[o[1]]+' '+H[j]:H[j]+' '+H[o[1]];const pa=phon(x.t),pb=hh.split(' ').map(phon);if(pa&&pb.every(Boolean)){const pc=pb.flat(),s=1-phDist(pa,pc)/Math.max(pa.length,pc.length);if(s>best){best=s;x.h=hh;x.hp=pc}}}});
  }});
  let tot=0,good=0;const issues=new Map(),missed=[],unknown=[];
  Tk.forEach(x=>{
    if(!x.st)x.st='miss';
    if(!x.ph){tot++;if(x.st==='ok')good++;else if(x.st==='miss')missed.push(x.t);else unknown.push([x.t,x.h]);return}
    x.pr=x.ph.map(p=>({p,ok:x.st==='ok',got:null}));
    if(x.st==='sub'){
      const hp=x.hp||phon(x.h);
      if(hp&&1-phDist(x.ph,hp)/Math.max(x.ph.length,hp.length)>=0.34){
        align(x.ph,hp,same,()=>1).forEach(([a,b])=>{if(a<0)return;const r=x.pr[a];if(b>=0&&same(x.ph[a],hp[b]))r.ok=true;else{r.ok=false;r.got=b>=0?hp[b]:null}});
      }else{x.pr.forEach(r=>r.ok=false);unknown.push([x.t,x.h]);x.whole=true}
    }else if(x.st==='miss')missed.push(x.t);
    x.pr.forEach((r,k)=>{tot++;if(r.ok){good++;return}
      if(x.st!=='sub'||x.whole)return;
      const key=tipKey(r.p,k,x.pr.length,r.got),id=key+'|'+r.p.b+'>'+(r.got?r.got.b:'-');
      const e=issues.get(id)||{key,p:r.p,got:r.got,words:[],n:0,final:k===x.pr.length-1&&!r.p.v};
      e.n++;if(!e.words.includes(x.t))e.words.push(x.t);issues.set(id,e);
    });
  });
  const wordOk=words.map(()=>true);Tk.forEach(x=>{if(x.st!=='ok')wordOk[x.wi]=false});
  return{words,Tk,wordOk,score:tot?Math.round(100*good/tot):0,wOk:wordOk.filter(Boolean).length,issues:[...issues.values()].sort((a,b)=>b.n-a.n),missed,unknown};
}

/* ---------- rendering helpers ---------- */
const IC={
 play:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
 mic:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>',
 star:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>'
};
const wspans=t=>t.split(/\s+/).filter(Boolean).map(w=>`<span class="w" data-w="${esc(w)}">${esc(w)}</span>`).join(' ');
const bestTag=id=>P[id]!=null?`<span class="best${P[id]>=80?' hi':''}">Tốt nhất ${P[id]}%</span>`:'<span class="best"></span>';
const actBtns=id=>`<div class="acts"><button class="b pri" data-act="play">${IC.play}Nghe</button><button class="b" data-act="slow"><b>0.7×</b>Chậm</button><button class="b mic" data-act="mic">${IC.mic}Nói thử</button>${bestTag(id)}</div><div class="res"></div>`;
function card(it,extra,hideTag){
  const ex=it.kind==='v'&&it.ex?exItems[it.id]:null;
  const tag=it.tag&&!(hideTag&&it.kind==='v')?`<span class="tag">${esc(it.tag)}</span>`:'';
  const head=it.kind==='s'
    ?`<div class="expr">${esc(it.en)}</div><div class="en sent">${wspans(it.say)}</div>`
    :it.kind==='v'?`${tag}<h3 class="en">${wspans(it.en)}</h3><div class="ipa">${esc(it.ipa)}</div><div class="vi">${esc(it.vi)}</div>`
    :`${tag}<h3 class="en sent">${wspans(it.en)}</h3><div class="vi">${esc(it.vi)}</div>`;
  return `<article class="card${extra||''}" data-id="${esc(it.id)}">
   <div class="top"><div>${head}</div><button class="star${STAR[it.id]?' on':''}" data-act="star" aria-label="Đánh dấu ôn tập">${IC.star}</button></div>
   ${ex?`<div class="ex" data-id="${esc(ex.id)}"><span>${wspans(ex.en)}</span><button class="b sm" data-act="play" aria-label="Nghe câu ví dụ">${IC.play}</button><button class="b sm mic" data-act="mic" aria-label="Nói câu ví dụ">${IC.mic}</button></div>`:''}
   ${actBtns(it.id)}</article>`;
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d');
const SNDBY={};SOUNDS.forEach(s=>SNDBY[s.k]=s);

/* ---------- vocabulary by lesson ---------- */
const VT={all:'Tất cả chủ đề'};VOCAB_TOPICS.forEach(([k,l])=>VT[k]=l);
let vq='';
function gradeChips(){
  $('#c-vocab').innerHTML=[['6','Lớp 6'],['7','Lớp 7'],['8','Lớp 8'],['9','Lớp 9'],['topic','Theo chủ đề']].map(([k,l])=>`<button class="chip${S.grade===k&&!vq?' on':''}" data-k="${k}">${l}</button>`).join('');
}
function lessonOptions(){
  const sel=$('#lessonSel');
  if(S.grade==='topic'){
    sel.innerHTML=Object.entries(VT).map(([k,l])=>`<option value="t-${k}"${S.lesson==='t-'+k?' selected':''}>${esc(l)}</option>`).join('');
    if(!S.lesson.startsWith('t-')){S.lesson='t-all';sel.value='t-all'}
    return;
  }
  const g=DATA.grades[S.grade];
  sel.innerHTML=g.map(c=>`<optgroup label="${esc(c.ch)}">${c.lessons.map(l=>`<option value="${S.grade}-${l.n}">Bài ${l.n}. ${esc(l.name)}</option>`).join('')}</optgroup>`).join('');
  if(!LIDX[S.lesson]||!S.lesson.startsWith(S.grade+'-'))S.lesson=S.grade+'-'+g[0].lessons[0].n;
  sel.value=S.lesson;
}
function curVocabItems(){
  if(vq){
    const q=fold(vq.trim());
    const all=[...LESSONS.flatMap(L=>L.items),...topicVocab];
    return all.filter(it=>fold(it.en+' '+it.vi).includes(q)).slice(0,120);
  }
  if(S.grade==='topic'){const k=S.lesson.slice(2);return topicVocab.filter(it=>k==='all'||it.t===k)}
  const L=LIDX[S.lesson];return L?[L.ex,...L.items].filter(Boolean):[];
}
function renderVocab(){
  if(!DATA)return;
  gradeChips();
  $('#lhead').hidden=!!vq;
  if(!vq){
    lessonOptions();
    if(S.grade==='topic'){$('#lt').textContent=VT[S.lesson.slice(2)];$('#lch').textContent='Từ vựng Toán THCS theo chủ đề, có câu ví dụ'}
    else{const L=LIDX[S.lesson];$('#lt').textContent='Bài '+L.n+'. '+L.name;$('#lch').textContent='Toán '+L.g+' · '+L.ch}
  }
  const rows=curVocabItems();
  $('#n-vocab').textContent=(vq?rows.length+' kết quả':rows.filter(r=>r.kind==='v').length+' từ');
  if(vq){$('#lhead').hidden=true}
  $('#l-vocab').innerHTML=rows.length?rows.map(it=>card(it,it.kind==='x'?' wide':'',!vq)).join(''):'<p class="empty">Không tìm thấy từ nào.</p>';
  save();
}
$('#c-vocab').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||!DATA)return;stopAutoV();vq='';$('#q-vocab').value='';S.grade=b.dataset.k;S.lesson=S.grade==='topic'?'t-all':S.grade+'-'+DATA.grades[S.grade][0].lessons[0].n;renderVocab()});
$('#lessonSel').addEventListener('change',e=>{stopAutoV();S.lesson=e.target.value;renderVocab()});
function stepLesson(d){
  stopAutoV();const sel=$('#lessonSel'),opts=[...sel.options],i=opts.findIndex(o=>o.value===S.lesson);
  const j=i+d;
  if(j>=0&&j<opts.length){S.lesson=opts[j].value;renderVocab();window.scrollTo({top:$('#lhead').offsetTop-10,behavior:'smooth'})}
  else if(S.grade!=='topic'){const ng=String(+S.grade+d);if(DATA.grades[ng]){S.grade=ng;const g=DATA.grades[ng];const ls=g.flatMap(c=>c.lessons);S.lesson=ng+'-'+(d>0?ls[0].n:ls[ls.length-1].n);renderVocab()}}
}
$('#pv').onclick=()=>stepLesson(-1);$('#nx').onclick=()=>stepLesson(1);
$('#q-vocab').addEventListener('input',e=>{vq=e.target.value;renderVocab()});
let autoV=false;
function setAutoV(){const b=$('#autoV');b.classList.toggle('on',autoV);b.querySelector('span').textContent=autoV?'Đang đọc – bấm để dừng':'Đọc lần lượt cả bài'}
function stopAutoV(){if(autoV){autoV=false;stopSpeak();setAutoV();document.querySelectorAll('#l-vocab .card.cur').forEach(c=>c.classList.remove('cur'))}}
$('#autoV').onclick=async()=>{
  if(autoV){stopAutoV();return}
  autoV=true;setAutoV();
  const cards=[...document.querySelectorAll('#l-vocab .card')];
  for(const c of cards){
    if(!autoV)break;const it=ITEMS[c.dataset.id];if(!it)continue;
    cards.forEach(x=>x.classList.toggle('cur',x===c));c.scrollIntoView({block:'center',behavior:'smooth'});
    await speak(it.say);if(!autoV)break;await wait(estMs(it.say)*S.gap);
  }
  cards.forEach(x=>x.classList.remove('cur'));autoV=false;setAutoV();
};

/* ---------- symbols & classroom lists ---------- */
const F={sym:{all:sym,topics:SYM_TOPICS,t:'all',q:''},cls:{all:[],topics:[],t:'all',q:''}};
function chips(key){const f=F[key];$('#c-'+key).innerHTML=[['all','Tất cả'],...f.topics].map(([k,l])=>`<button class="chip${f.t===k?' on':''}" data-k="${k}">${esc(l)}</button>`).join('')}
function renderList(key){
  const f=F[key],q=fold(f.q.trim());
  const rows=f.all.filter(it=>(f.t==='all'||it.t===f.t)&&(!q||fold(it.en+' '+it.say+' '+it.vi).includes(q)));
  $('#n-'+key).textContent=rows.length+' mục';
  $('#l-'+key).innerHTML=rows.length?rows.map(it=>card(it)).join(''):'<p class="empty">Không tìm thấy mục nào.</p>';
}
['sym','cls'].forEach(k=>{
  $('#c-'+k).addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;F[k].t=b.dataset.k;chips(k);renderList(k)});
  $('#q-'+k).addEventListener('input',e=>{F[k].q=e.target.value;renderList(k)});
});
chips('sym');renderList('sym');

/* ---------- sounds ---------- */
function renderSounds(){
  $('#l-snd').innerHTML=SOUNDS.map(s=>{const it=ITEMS['p:'+s.k];return `<article class="card" id="snd-${s.k}" data-id="${it.id}">
    <div class="top"><div class="sym">/${esc(s.ipa)}/</div><div><h3>${esc(s.name)}</h3>${SND[s.k]?`<span class="tag">Bị nghe nhầm ${SND[s.k]} lần</span>`:''}</div></div>
    <p class="how">${esc(s.how)}</p><p class="err">${esc(s.err)}</p>
    <div><div class="lab">Cặp từ dễ nhầm – chạm để nghe</div><div class="pairs">${s.pairs.map(([a,b])=>`<button data-say="${esc(a)}">${esc(a)}</button><button data-say="${esc(b)}">${esc(b)}</button>`).join('<span style="width:8px"></span>')}</div></div>
    <div><div class="lab">Từ Toán có âm này</div><div class="pairs">${s.words.map(w=>`<button data-say="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>
    <div><div class="lab">Câu luyện</div><div class="en sent">${wspans(s.sent)}</div></div>
    ${actBtns(it.id)}</article>`}).join('');
}
renderSounds();

/* ---------- review ---------- */
let revT='all';
function renderRev(){
  const done=Object.keys(P).filter(id=>ITEMS[id]);
  const avg=done.length?Math.round(done.reduce((a,id)=>a+P[id],0)/done.length):0;
  $('#stats').innerHTML=`<div class="stat"><b>${done.length}</b><span>mục đã luyện</span></div><div class="stat"><b>${avg}%</b><span>điểm phát âm trung bình</span></div><div class="stat"><b>${done.filter(id=>P[id]>=80).length}</b><span>mục đạt từ 80%</span></div>`;
  const ws=Object.entries(SND).filter(([k])=>SNDBY[k]).sort((a,b)=>b[1]-a[1]).slice(0,6);
  $('#weakSnd').innerHTML=ws.length?`<b>Âm cô hay bị sai nhất:</b><div class="pairs">${ws.map(([k,n])=>`<button class="go" data-go="${k}">/${esc(SNDBY[k].ipa)}/ · ${n} lần</button>`).join('')}</div>`:'';
  $('#c-rev').innerHTML=[['all','Cần ôn (dưới 80% + đánh dấu)'],['star','Đã đánh dấu'],['weak','Dưới 80%']].map(([k,l])=>`<button class="chip${revT===k?' on':''}" data-k="${k}">${l}</button>`).join('');
  const rows=Object.values(ITEMS).filter(it=>it.kind!=='e'||P[it.id]!=null).filter(it=>{const w=P[it.id]!=null&&P[it.id]<80,s=!!STAR[it.id];return revT==='star'?s:revT==='weak'?w:(s||w)});
  $('#n-rev').textContent=rows.length+' mục';
  $('#l-rev').innerHTML=rows.length?rows.map(it=>card(it)).join(''):'<p class="empty">Chưa có mục nào. Bấm ngôi sao trên thẻ để đánh dấu, hoặc luyện nói – câu dưới 80% sẽ tự vào đây.</p>';
}
$('#c-rev').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;revT=b.dataset.k;renderRev()});

/* ---------- analysis display ---------- */
function showAnalysis(resEl,it,A,heard){
  const c=A.score>=80?'var(--g)':A.score>=60?'var(--warn)':'var(--bad)';
  const fb=A.score>=90?'Excellent! Phát âm rất rõ.':A.score>=80?'Good! Còn vài âm nhỏ cần chỉnh.':A.score>=60?'Khá – xem các âm màu đỏ bên dưới.':A.score>0?'Cần luyện thêm – bấm Chậm, nghe kĩ từng âm rồi nói lại.':'Chưa nghe rõ – đọc to và gần micro hơn nhé.';
  const byW=A.words.map(()=>[]);A.Tk.forEach(x=>byW[x.wi].push(x));
  const wds=A.words.map((w,i)=>{
    const chips=A.wordOk[i]?'':byW[i].map(x=>x.pr?x.pr.map(r=>`<i class="${r.ok?'':'bad'}" title="${r.ok?'':(r.got?'nghe thành /'+esc(r.got.ipa)+'/':'bị mất âm')}">${esc(r.p.ipa)}</i>`).join(''):'').join('<i> </i>');
    return `<span class="wd ${A.wordOk[i]?'ok':'no'}"><span class="w" data-w="${esc(w)}">${esc(w)}</span>${chips?`<span class="ph">${chips}</span>`:''}</span>`;
  }).join('');
  const iss=A.issues.slice(0,4).map(e=>{
    const s=SNDBY[e.key];
    const what=e.got?`máy nghe thành <b class="s">/${esc(e.got.ipa)}/</b>`:(e.final?'bị mất ở cuối từ':'bị mất');
    return `<div class="iss"><div class="h"><b class="s">/${esc(e.p.ipa)}/</b> trong <i>${e.words.map(esc).join(', ')}</i> – ${what}</div>
      ${s?`<p>${esc(s.how)}</p><div class="pairs">${s.pairs.slice(0,2).map(([a,b])=>`<button data-say="${esc(a)}">${esc(a)}</button><button data-say="${esc(b)}">${esc(b)}</button>`).join('')}<button class="go" data-go="${s.k}">Luyện âm /${esc(s.ipa)}/ ›</button></div>`
        :`<p>Bấm vào từ để nghe mẫu, nhại chậm từng âm, rồi nói lại cả câu.</p>`}</div>`;
  }).join('');
  const miss=A.missed.length?`<div class="iss"><div class="h">Chưa nghe thấy: <i>${A.missed.map(esc).join(', ')}</i></div><p>Nói to, rõ từng từ, không nuốt âm cuối. Bấm vào từ để nghe mẫu.</p></div>`:'';
  const unk=A.unknown.length?`<div class="iss"><div class="h">Nghe nhầm thành từ khác: ${A.unknown.map(([t,h])=>`<i>${esc(t)}</i> → “${esc(h||'?')}”`).join(', ')}</div><p>Từ này bị máy nghe thành một từ khác hẳn – nghe mẫu ở tốc độ chậm, chú ý trọng âm và nguyên âm.</p></div>`:'';
  const canRec=!inFrame&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder;
  resEl.innerHTML=`<div class="score"><div class="ring" style="--p:${A.score};--c:${c}"><span>${A.score}%</span></div><div><div class="lbl">${fb}</div><small>Điểm phát âm theo từng âm · đúng ${A.wOk}/${A.words.length} từ</small></div></div>
   <div class="wds">${wds}</div>${iss}${miss}${unk}
   ${A.score>=95&&!iss?'<div class="good">Không phát hiện âm nào bị sai. Tuyệt vời!</div>':''}
   <div class="heard">Máy nghe được: “${esc(heard||'…')}”</div>
   ${canRec?`<div class="acts"><button class="b rec" data-act="rec">${IC.mic}Ghi âm giọng mình để so sánh</button></div><div class="recbox"></div>`:''}`;
}
function noteSounds(A){A.issues.forEach(e=>{if(SNDBY[e.key])SND[e.key]=(SND[e.key]||0)+1});save()}

/* ---------- mic flow ---------- */
function startMic(btn,it,resEl,onDone){
  if(listening){stopListen();return}
  if(!micMode){resEl.innerHTML='<p class="heard">Micro chưa dùng được ở đây. Hãy mở app bằng Chrome (Android) hoặc Safari (iPhone) từ địa chỉ đã cài lên điện thoại để chấm điểm phát âm. Cô vẫn nghe mẫu và nhại theo bình thường.</p>';return}
  stopSpeak();
  listening=btn;btn.classList.add('on');
  resEl.innerHTML='<p class="live">Đang nghe… đọc to câu trên rồi chờ một chút</p>';
  const update=t=>{const p=resEl.querySelector('.live');if(p)p.textContent='Đang nghe: '+t};
  let p;
  if(micMode==='claude'){
    p=new Promise(res=>{L0={final:'',part:'',update,done:res}});
    cdict.start().catch(e=>{const code=e&&(e.code||e.message);if(L0){const s=L0;L0=null;s.done([''])}
      if(code==='not_granted'){cdict=null;setMic();toast('Micro bị tắt cho trang này')}else toast('Không bật được micro, thử lại nhé')});
    setTimeout(()=>{if(L0&&L0.update===update)cdict&&cdict.stop().catch(()=>{})},20000);
  }else p=nativeListen(update);
  p.then(async alts=>{
    listening=null;btn.classList.remove('on');
    if(!DICT)await dictReady;
    let best=null,heard='';
    alts.forEach(a=>{const A=analyze(it.say,a);if(!best||A.score>best.score){best=A;heard=a}});
    showAnalysis(resEl,it,best,heard);
    if(heard.trim()){P[it.id]=Math.max(P[it.id]||0,best.score);noteSounds(best);save()}
    const bt=(resEl.closest('.ln')||resEl.closest('.card'))?.querySelector('.best');if(bt&&P[it.id]!=null){bt.textContent='Tốt nhất '+P[it.id]+'%';bt.classList.toggle('hi',P[it.id]>=80)}
    onDone&&onDone(best);
  });
}
let recState=null;
async function toggleRec(btn,it){
  const box=btn.closest('.res').querySelector('.recbox');
  if(recState){recState.mr.stop();return}
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mr=new MediaRecorder(stream),chunks=[];
    recState={mr};btn.classList.add('on');btn.lastChild.textContent='Đang ghi – bấm để dừng';
    mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());recState=null;btn.classList.remove('on');btn.lastChild.textContent='Ghi âm lại';
      const url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}));
      box.innerHTML=`<div class="lab" style="font-size:13px;font-weight:700;color:var(--mute)">Giọng của cô</div><audio controls src="${url}"></audio><div class="pairs" style="margin-top:6px"><button data-say="${esc(it.say)}">Nghe lại giọng mẫu</button></div>`;};
    mr.start();setTimeout(()=>{if(recState&&recState.mr===mr)mr.stop()},20000);
  }catch(e){toast('Không mở được micro để ghi âm')}
}
document.querySelector('main').addEventListener('click',e=>{
  const sy=e.target.closest('[data-say]');if(sy){speak(sy.dataset.say,Math.min(S.rate,0.85));return}
  const go=e.target.closest('[data-go]');if(go){show('snd');const c=$('#snd-'+go.dataset.go);if(c){c.scrollIntoView({block:'start'});c.classList.add('cur');setTimeout(()=>c.classList.remove('cur'),2000)}return}
  const w=e.target.closest('.w');
  if(w&&!e.target.closest('button')){sayWord(w.dataset.w);return}
  const b=e.target.closest('[data-act]');if(!b)return;
  const holder=b.closest('[data-id]');if(!holder)return;const it=ITEMS[holder.dataset.id];if(!it)return;
  const cardEl=b.closest('.ln,.card,.lsn');const resEl=cardEl.querySelector('.res');
  const act=b.dataset.act;
  if(act==='play')speak(it.say);
  else if(act==='slow')speak(it.say,0.65);
  else if(act==='mic')startMic(b,it,resEl);
  else if(act==='rec')toggleRec(b,it);
  else if(act==='star'){STAR[it.id]=!STAR[it.id];if(!STAR[it.id])delete STAR[it.id];b.classList.toggle('on',!!STAR[it.id]);save()}
});

/* ---------- lesson script ---------- */
let li=0,auto=false;
function renderLesson(){
  const it=lesson[li];
  $('#lsnBox').dataset.id=it.id;
  $('#stages').innerHTML=LESSON.map(([st],i)=>`<button class="chip${it.si===i?' on':''}" data-s="${i}">${esc(st)}</button>`).join('');
  $('#lStage').textContent=it.t;$('#lPos').textContent=(li+1)+' / '+lesson.length;
  $('#lBar').style.width=((li+1)/lesson.length*100)+'%';
  $('#lEn').innerHTML=wspans(it.en);$('#lVi').textContent=it.vi;$('#lRes').innerHTML='';
  document.querySelectorAll('#script li').forEach((x,i)=>x.classList.toggle('cur',i===li));
  renderScriptScores();
}
function renderScript(){
  let k=0;
  $('#script').innerHTML='<h3 style="font-size:20px">Toàn bộ kịch bản tiết dạy</h3>'+LESSON.map(([st,arr])=>`<h3>${esc(st)}</h3><ol start="${k+1}">${arr.map(([en])=>`<li data-i="${k}">${esc(en)}<span class="d" data-i="${k++}"></span></li>`).join('')}</ol>`).join('');
}
function renderScriptScores(){document.querySelectorAll('#script li .d').forEach(x=>{const id=lesson[+x.dataset.i].id;x.textContent=P[id]!=null?P[id]+'%':''})}
renderScript();renderLesson();
const go=i=>{li=Math.max(0,Math.min(lesson.length-1,i));renderLesson()};
$('#stages').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;stopAuto();go(lesson.findIndex(x=>x.si===+b.dataset.s))});
$('#script').addEventListener('click',e=>{const l=e.target.closest('li');if(!l)return;stopAuto();go(+l.dataset.i);speak(lesson[li].say);$('#lsnBox').scrollIntoView({behavior:'smooth'})});
$('#lPrev').onclick=()=>{stopAuto();go(li-1)};
$('#lNext').onclick=()=>{stopAuto();go(li+1)};
$('#lPlay').onclick=()=>speak(lesson[li].say);
$('#lSlow').onclick=()=>speak(lesson[li].say,0.65);
$('#lMic').onclick=()=>{stopAuto();startMic($('#lMic'),lesson[li],$('#lRes'),()=>renderScriptScores())};
function setAutoBtn(){const b=$('#lAuto');b.classList.toggle('on',auto);b.querySelector('span').textContent=auto?'Đang chạy – bấm để dừng':'Tự động: nghe → nhại lại';b.querySelector('svg').innerHTML=auto?'<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>':'<path d="M8 5v14l11-7z"/>'}
function stopAuto(){if(auto){auto=false;stopSpeak();setAutoBtn()}}
async function runAuto(){
  while(auto){
    renderLesson();
    $('#lRes').innerHTML='<p class="heard">Nghe mẫu…</p>';
    await speak(lesson[li].say);if(!auto)break;
    $('#lRes').innerHTML='<p class="live">Đến lượt cô – nói lại câu này!</p>';
    await wait(estMs(lesson[li].say)*S.gap);if(!auto)break;
    if(li<lesson.length-1)li++;else{auto=false;toast('Hoàn thành cả tiết! Excellent!')}
  }
  setAutoBtn();renderLesson();
}
$('#lAuto').onclick=()=>{if(auto){stopAuto();return}auto=true;setAutoBtn();runAuto()};


/* ---------- textbook exercises ---------- */
let XD=null,xLesson=null,xAuto=null;
const fracHTML=s=>esc(s).replace(/\\f\{([^{}]*)\}\{([^{}]*)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
const plainMath=s=>s.replace(/\\f\{([^{}]*)\}\{([^{}]*)\}/g,'$1/$2');
const ONS=new Set('pl pr bl br tr dr kl kr ɡl ɡr fl fr θr ʃr sp st sk sm sn sl sw tw kw dw ɡw pj bj kj fj mj hj vj spr str skr spl skw skj spj'.split(' '));
function ipaWord(w){
  const ph=phon(w);if(!ph)return w;
  const vi=ph.map((p,i)=>p.v?i:-1).filter(i=>i>=0),mk={};
  if(vi.length>1)vi.forEach((i,k)=>{const s=ph[i].s;if(s!=='1'&&s!=='2')return;const prev=k?vi[k-1]:-1;let pos=i;
    for(let st=prev+1;st<i;st++){const cl=ph.slice(st,i).map(p=>p.ipa).join('');if(i-st===1||ONS.has(cl)){pos=st;break}}
    if(k===0&&prev+1<i)pos=prev+1;mk[pos]=s==='1'?'ˈ':'ˌ'});
  return ph.map((p,i)=>(mk[i]||'')+p.ipa).join('');
}
function ipaLine(s){return '/'+toks(s).map(ipaWord).join(' ')+'/'}
function lineItem(id,shown,read){
  const say=read.replace(/\s*\|\s*/g,', ').replace(/,\s*,/g,',').replace(/^,\s*/,'');
  return add({id,kind:'q',en:say,say,shown:shown.replace(/\s*\|\s*/g,' '),read,vi:''});
}
function buildEx(d){
  XD=d;
  d.chapters.forEach((C,ci)=>C.lessons.forEach(L=>{L.key='x'+C.g+'-'+L.n;L.ci=ci;L.ex.forEach((e,ei)=>{
    const mk=(arr,tag)=>arr.map((ln,i)=>{const sh=typeof ln==='string'?ln:ln[0],rd=typeof ln==='string'?ln:ln[1];return lineItem('q:'+L.key+':'+ei+tag+i,sh,rd)});
    e.qi=mk(e.q,'q');e.si=mk(e.s,'s');
  })}));
  $('#xBook').innerHTML=d.chapters.map((C,i)=>`<option value="${i}">${esc(C.book+' · '+C.ch)}</option>`).join('');
  const all=d.chapters.flatMap(C=>C.lessons);
  xLesson=all.find(L=>L.key===S.xl)||all[0];
  renderExSel();renderEx();
}
function renderExSel(){
  const C=XD.chapters[xLesson.ci];$('#xBook').value=xLesson.ci;
  $('#xLesson').innerHTML=C.lessons.map(L=>`<option value="${L.key}">${typeof L.n==='number'?'Bài '+L.n+'. ':''}${esc(L.name)}</option>`).join('');
  $('#xLesson').value=xLesson.key;
}
function lineHTML(it){
  const chunks=it.read.split('|').map(c=>c.trim()).filter(Boolean);
  return `<div class="ln" data-id="${esc(it.id)}"><div class="m">${fracHTML(it.shown)}</div>
    <div class="rd">Đọc: ${chunks.map(c=>`<span class="ck" data-say="${esc(c)}">${esc(c)}</span>`).join('<i>|</i>')}</div>
    <div class="ip" hidden></div>
    <div class="acts"><button class="b pri" data-act="play">${IC.play}Nghe</button><button class="b" data-act="slow">0.7×</button><button class="b mic" data-act="mic">${IC.mic}Nói thử</button><button class="b" data-act="ipa">IPA</button>${bestTag(it.id)}</div>
    <div class="res"></div></div>`;
}
function exScore(e){const ids=[...e.qi,...e.si].map(x=>x.id).filter(id=>P[id]!=null);return ids.length?Math.round(ids.reduce((a,id)=>a+P[id],0)/ids.length)+'% · '+ids.length+'/'+(e.qi.length+e.si.length)+' câu':''}
function renderEx(){
  if(!XD)return;
  const C=XD.chapters[xLesson.ci],L=xLesson;
  $('#xHead').innerHTML=`<h2>${typeof L.n==='number'?'Bài '+L.n+'. ':''}${esc(L.name)}</h2><div>${esc(L.en)} · ${esc(C.book)}</div>`;
  $('#xList').innerHTML=L.ex.map((e,ei)=>`<details class="xc" data-ei="${ei}"><summary><b>${esc(e.k)}</b><span>${esc(plainMath(e.qi[0].shown))}</span><span class="sc">${exScore(e)}</span></summary>
    <div class="xb"><h4>Đề bài (trang ${e.p}) <button class="b" data-xplay="q">${IC.play}Nghe đề</button></h4>${e.qi.map(lineHTML).join('')}
    <h4>Lời giải <button class="b" data-xplay="s">${IC.play}Nghe lời giải</button><button class="b" data-xshadow="1">Luyện nói tự động</button></h4>${e.si.map(lineHTML).join('')}</div></details>`).join('');
  S.xl=L.key;save();
}
function stopXAuto(){if(xAuto){xAuto.on=false;stopSpeak();document.querySelectorAll('.ln.cur').forEach(x=>x.classList.remove('cur'));document.querySelectorAll('[data-xshadow].on,[data-xplay].on').forEach(b=>b.classList.remove('on'));xAuto=null}}
async function runX(btn,items,shadow){
  if(xAuto){const same=xAuto.btn===btn;stopXAuto();if(same)return}
  const st={on:true,btn};xAuto=st;btn.classList.add('on');
  for(const it of items){
    if(!st.on)break;const el=document.querySelector(`.ln[data-id="${CSS.escape(it.id)}"]`);
    document.querySelectorAll('.ln.cur').forEach(x=>x.classList.remove('cur'));if(el){el.classList.add('cur');el.scrollIntoView({block:'center',behavior:'smooth'})}
    await speak(it.say);if(!st.on)break;
    if(shadow){if(el)el.querySelector('.res').innerHTML='<p class="live">Đến lượt cô – nhắc lại câu này!</p>';await wait(estMs(it.say)*S.gap);if(el)el.querySelector('.res').innerHTML=''}
    else await wait(350);
  }
  if(xAuto===st){btn.classList.remove('on');document.querySelectorAll('.ln.cur').forEach(x=>x.classList.remove('cur'));xAuto=null}
}
$('#xList').addEventListener('click',e=>{
  const pb=e.target.closest('[data-xplay],[data-xshadow]');
  if(pb){e.preventDefault();const ex=xLesson.ex[+pb.closest('.xc').dataset.ei];runX(pb,pb.dataset.xshadow?ex.si:(pb.dataset.xplay==='q'?ex.qi:ex.si),!!pb.dataset.xshadow);return}
  const ib=e.target.closest('[data-act="ipa"]');
  if(ib){const ln=ib.closest('.ln'),box=ln.querySelector('.ip'),it=ITEMS[ln.dataset.id];
    const show=()=>{box.textContent=ipaLine(it.say);box.hidden=!box.hidden};
    if(DICT)show();else dictReady.then(show);e.stopPropagation()}
},true);
$('#xList').addEventListener('toggle',e=>{if(e.target.open)stopXAuto()},true);
$('#xBook').addEventListener('change',e=>{stopXAuto();xLesson=XD.chapters[+e.target.value].lessons[0];renderExSel();renderEx()});
$('#xLesson').addEventListener('change',e=>{stopXAuto();xLesson=XD.chapters[xLesson.ci].lessons.find(L=>L.key===e.target.value);renderEx()});
function stepX(d){stopXAuto();const all=XD.chapters.flatMap(C=>C.lessons),i=all.indexOf(xLesson),j=i+d;if(j>=0&&j<all.length){xLesson=all[j];renderExSel();renderEx();window.scrollTo({top:0,behavior:'smooth'})}}
$('#xpv').onclick=()=>stepX(-1);$('#xnx').onclick=()=>stepX(1);

/* ---------- tabs ---------- */
let view='vocab';
function show(v){
  view=v;stopAuto();stopAutoV();if(typeof stopXAuto==='function')stopXAuto();
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!=='v-'+v);
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  $('#hint').hidden=v==='lsn'||v==='snd'||v==='ex';
  if(v==='rev')renderRev();
  if(v==='lsn')renderLesson();
  if(v==='snd')renderSounds();
  window.scrollTo(0,0);
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.v)});

/* ---------- settings ---------- */
function fillVoices(){
  const sel=$('#voice');if(!sel)return;
  const list=voices.slice().sort((a,b)=>a.lang.localeCompare(b.lang)||a.name.localeCompare(b.name));
  sel.innerHTML='<option value="">Tự chọn giọng tốt nhất</option>'+list.map(v=>`<option value="${esc(v.voiceURI)}"${v.voiceURI===S.voice?' selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
  $('#voiceNote').textContent=list.length?'Chọn giọng có chữ “Google”, “Natural”, “Enhanced”, “Premium” để nghe tự nhiên nhất.':(ctts?'Đang dùng giọng đọc của Claude.':'Máy chưa có giọng tiếng Anh. Trên Android: Cài đặt › Chuyển văn bản thành giọng nói › cài gói tiếng Anh.');
}
function micInfo(){const el=$('#micInfo');if(el)el.textContent=micMode==='native'?'Đang dùng nhận dạng giọng nói của trình duyệt.':micMode==='claude'?'Đang dùng micro qua Claude.':'Chưa dùng được ở đây – mở bản đã cài trên điện thoại (Chrome/Safari) để chấm điểm.'}
setMic();
function syncSet(){
  document.querySelectorAll('#accent button').forEach(b=>b.classList.toggle('on',b.dataset.a===S.accent));
  $('#rate').value=S.rate;$('#rateV').textContent=Number(S.rate).toFixed(2)+'×';
  $('#gap').value=S.gap;$('#gapV').textContent='gấp '+Number(S.gap).toFixed(1)+' lần độ dài câu';
  fillVoices();micInfo();
}
$('#openSet').onclick=()=>{syncSet();$('#ov').hidden=false};
$('#closeSet').onclick=()=>{$('#ov').hidden=true};
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')$('#ov').hidden=true});
$('#accent').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.accent=b.dataset.a;S.voice='';save();syncSet()});
$('#voice').onchange=e=>{S.voice=e.target.value;save()};
$('#rate').oninput=e=>{S.rate=+e.target.value;save();syncSet()};
$('#gap').oninput=e=>{S.gap=+e.target.value;save();syncSet()};
$('#testV').onclick=()=>speak('Good morning, class. Today we are going to solve linear equations in one variable.');
let resetArm=0;
$('#resetP').onclick=e=>{
  if(Date.now()-resetArm<4000){P={};SND={};save();resetArm=0;e.target.textContent='Đã xoá';renderVocab();if(view==='rev')renderRev();renderScriptScores();return}
  resetArm=Date.now();e.target.textContent='Bấm lần nữa để xoá';setTimeout(()=>{e.target.textContent='Xoá điểm đã luyện'},4000);
};
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#ov').hidden=true;if(view==='lsn'&&!e.target.closest('input,select')){if(e.key==='ArrowRight'){stopAuto();go(li+1)}if(e.key==='ArrowLeft'){stopAuto();go(li-1)}}});
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)}

/* ---------- data loading ---------- */
let DATA=null;
const INV={"A": "AA", "Q": "AE", "U": "AH", "O": "AO", "W": "AW", "Y": "AY", "E": "EH", "R": "ER", "X": "EY", "I": "IH", "J": "IY", "V": "OW", "Z": "OY", "H": "UH", "K": "UW", "b": "B", "c": "CH", "d": "D", "q": "DH", "f": "F", "g": "G", "h": "HH", "j": "JH", "k": "K", "l": "L", "m": "M", "n": "N", "x": "NG", "p": "P", "r": "R", "s": "S", "w": "SH", "t": "T", "y": "TH", "v": "V", "u": "W", "i": "Y", "z": "Z", "e": "ZH"};
const dictReady=Promise.all([1, 2, 3, 4, 5, 6].map(i=>fetch('dict'+i+'.txt').then(r=>r.text()))).then(parts=>{const d={};parts.join('\n').split('\n').forEach(l=>{const k=l.indexOf(' ');if(k<1)return;const w=l.slice(0,k),c=l.slice(k+1),o=[];for(let i=0;i<c.length;i++){const ch=c[i];let p=INV[ch];if(/[A-Z]/.test(ch)&&/\d/.test(c[i+1]||'')){p+=c[i+1];i++}o.push(p)}d[w]=o.join(' ')});DICT=d}).catch(()=>{DICT={}});
Promise.all(['data1.json','data2.json'].map(f=>fetch(f).then(r=>r.json()))).then(([a,b])=>{const d={grades:Object.assign({},a.grades,b.grades),cls:b.cls};
  DATA=d;
  Object.entries(d.grades).forEach(([g,chs])=>chs.forEach(c=>c.lessons.forEach(l=>{
    const key=g+'-'+l.n,tag='Toán '+g+' · Bài '+l.n;
    const L={key,g,n:l.n,name:l.name,ch:c.ch,items:l.words.map(([en,ipa,vi])=>add({id:'b:'+key+':'+slug(en),kind:'v',en,say:en,ipa,vi,tag}))};
    if(l.ex)L.ex=add({id:'x:'+key,kind:'x',en:l.ex[0],say:l.ex[0],vi:l.ex[1],tag:'Câu mẫu của bài'});
    LESSONS.push(L);LIDX[key]=L;
  })));
  d.cls.forEach(([k,l,arr])=>{clsTopics.push([k,l]);arr.forEach(([en,vi])=>cls.push(add({id:'c:'+slug(en),kind:'c',t:k,en,say:en,vi})))});
  F.cls.all=cls;F.cls.topics=clsTopics;chips('cls');renderList('cls');
  renderVocab();
}).catch(()=>{$('#l-vocab').innerHTML='<p class="empty">Không tải được dữ liệu. Kiểm tra mạng rồi mở lại app.</p>'});

window.__mec={analyze,dictReady,showAnalysis,ITEMS};
const XFILES=["ex1.json", "ex2.json"];
Promise.all(XFILES.map(f=>fetch(f).then(r=>r.json()))).then(ps=>{const out=[];ps.forEach(p=>p.chapters.forEach(C=>{const o=out.find(x=>x.g===C.g&&x.ch===C.ch);if(o)o.lessons.push(...C.lessons);else out.push(C)}));buildEx({chapters:out})}).catch(()=>{$('#xList').innerHTML='<p class="empty">Không tải được lời giải.</p>'});
/* ---------- platform hooks ---------- */
if(window.claude&&window.claude.use){
  window.claude.use('tts').then(t=>{if(t){ctts=t;fillVoices()}}).catch(()=>{});
  window.claude.use('dictation').then(d=>{if(d){cdict=d;setupDict(d);setMic()}}).catch(()=>{});
}
if(!inFrame&&'serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}
const hot=window.claude&&window.claude.hot;
if(hot){hot.snapshot(()=>({view,li}));const st=d=>{if(d&&d.view){li=d.li|0;show(d.view)}};hot.ready?hot.ready(st):st(hot.data)}
}
