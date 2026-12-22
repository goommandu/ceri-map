/* 소개 페이지: 실제 자료로 그린 그래프, 전체 기간 지도표, 편집 가능한 빈칸 */
{
const $=i=>document.getElementById(i),D=CERI_DATA,M=D.meta.months,T=CERI.T,TH=2,C=window.CERI_CONTENT,esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
CERI.globe($('globe'),{lon:-40,lat:16,spin:2.4,color:()=>'#929aa9'});
/* 첫 화면의 세 그래프 */
const mini=(el,z,a,b,title,col)=>{const s=M.indexOf(a),e=M.indexOf(b),v=z.slice(s,e+1),w=230,h=96,hi=Math.max(...v)*1.08,lo=Math.min(-1,...v),X=i=>i/(v.length-1)*w,Y=x=>(hi-x)/(hi-lo)*h;let d='';v.forEach((x,i)=>{if(x!=null)d+=(i&&v[i-1]!=null?'L':'M')+X(i).toFixed(1)+' '+Y(x).toFixed(1)});
 el.innerHTML=`<b>${title}</b><span>${a.replace('-','.')}~${b.replace('-','.')}</span><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><path d="M0 ${Y(TH)}H${w}" stroke="#8b919d" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`};
/* 34개국 × 417개월 */
const COL={A:'#6250d6',B:'#2a78d6',C:'#eb6834'},EV=[['2008-10','금융위기','Financial crisis'],['2011-11','유로 재정위기','Euro debt crisis'],['2014-12','러시아 루블','Russian rouble'],['2020-03','코로나19','COVID-19'],['2022-03','러시아 침공 직후','After the invasion']];
const kind=(i,t)=>{const g=D.gpr_z[i][t],c=D.ceri1[i][t];return g==null||c==null?'N':g>=TH?(c>=TH?'A':'B'):c>=TH?'C':'D'};
const KN=()=>({A:T('A 일치','A Both'),B:T('B 보도만','B News only'),C:T('C 충격만','C Market only'),D:T('D 평시','D Calm'),N:T('계산 안 됨','Not computed')});
const L=104,TOP=30,RH=13,rows=D.meta.countries.map(c=>c.iso3);let W=0,cw=1;
const heat=()=>{const cv=$('heat'),r=Math.min(devicePixelRatio||1,2);W=Math.max(760,$('heatw').clientWidth);cw=(W-L)/M.length;const H=TOP+rows.length*RH+22;cv.width=W*r;cv.height=H*r;cv.style.width=W+'px';cv.style.height=H+'px';
 const x=cv.getContext('2d'),cs=getComputedStyle(document.documentElement),v=n=>cs.getPropertyValue(n).trim();x.scale(r,r);x.font='500 12px "CERI Serif","CERI Serif More",serif';x.textBaseline='middle';
 rows.forEach((i,k)=>{const y=TOP+k*RH;x.fillStyle=v('--sub');x.textAlign='right';x.fillText(k%1?'':CERI.name(i).replace('남아프리카공화국','남아공'),L-8,y+RH/2);
  for(let t=0;t<M.length;t++){const q=kind(i,t);if(q==='N')continue;x.fillStyle=COL[q]||v('--line');x.fillRect(L+t*cw,y+1,q==='D'?cw+.5:Math.max(cw,1.8),RH-2)}});
 x.textAlign='center';x.fillStyle=v('--sub');for(let y=1995;y<=2025;y+=5)x.fillText(y,L+M.indexOf(y+'-01')*cw,H-9);
 x.fillStyle=v('--ink');x.strokeStyle=v('--ink');EV.forEach(([m,k,e],n)=>{const X=L+M.indexOf(m)*cw;x.globalAlpha=.45;x.beginPath();x.moveTo(X,TOP-6);x.lineTo(X,H-22);x.stroke();x.globalAlpha=1;x.textAlign=n===4?'left':n===3?'right':'center';x.fillText(T(k,e),n===3?X+8:n===4?X-2:X,n===4?22-14:14-6+ (n===3?12:0))});
};
const at=e=>{const b=$('heat').getBoundingClientRect(),t=Math.floor((e.clientX-b.left-L)/cw),k=Math.floor((e.clientY-b.top-TOP)/RH);return t>=0&&t<M.length&&rows[k]?[rows[k],t]:null};
$('heat').onpointermove=e=>{const q=at(e),p=$('tip');p.style.display=q?'block':'none';if(!q)return;p.textContent=`${CERI.name(q[0])} ${M[q[1]].replace('-','.')}\n${KN()[kind(...q)]}`;p.style.left=Math.min(innerWidth-p.offsetWidth-8,e.clientX+14)+'px';p.style.top=e.clientY-50+'px'};
$('heat').onpointerleave=()=>$('tip').style.display='none';
$('heat').onclick=e=>{const q=at(e);if(q)location.href=CERI.url('dashboard',`${M[q[1]]}-${q[0]}-c1`)};
const soon=()=>`<em>${T('입력 예정','To be added')}</em>`;
const fill=()=>{
 mini($('m1'),D.ceri2.RUS,'2012-01','2016-12',T('러시아 CERI 2.0','Russia, CERI 2.0'),'#eb6834');mini($('m2'),D.gpr_z.USA,'2000-01','2004-12',T('미국 GPR z','United States, GPR z'),'#5b8fe0');mini($('m3'),D.ceri1.ITA,'2018-01','2022-12',T('이탈리아 CERI 1.0','Italy, CERI 1.0'),'#eb6834');
 const K=KN();$('hl').innerHTML=Object.keys(K).map(k=>`<li><i style="background:${COL[k]||(k==='D'?'var(--line)':'var(--bg)')}"></i>${K[k]}</li>`).join('');
 for(const k in C.formula)$('f-'+k).innerHTML=C.formula[k]?esc(C.formula[k]):soon();for(const k in C.source)$('s-'+k).innerHTML=C.source[k]?esc(C.source[k]):soon();
 $('people').innerHTML=(C.team.length?C.team:[{}]).map(p=>`<li><div class="av" aria-hidden="true">${p.name?esc((CERI.lang==='en'&&p.nameEn||p.name)[0]):'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4"/><path d="M4 21a8 7 0 0 1 16 0z"/></svg>'}</div><dl>${[['name',T('이름','Name')],['role',T('담당 역할','Role')],['field',T('연구·개발 분야','Field')]].map(([a,b])=>`<div><dt>${b}</dt><dd>${p[a]?esc(CERI.lang==='en'&&p[a+'En']||p[a]):soon()}</dd></div>`).join('')}</dl></li>`).join('');
 heat()};
fill();document.addEventListener('ceri:lang',fill);let ow=0;new ResizeObserver(()=>{const w=$('heatw').clientWidth;if(w!==ow){ow=w;heat()}}).observe($('heatw'));new MutationObserver(heat).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});document.fonts?.ready.then(heat);
for(const a of document.querySelectorAll('.go'))a.href=CERI.url('dashboard');
const io='IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.classList.remove('wait');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
if(io)for(const e of document.querySelectorAll('.rise'))if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');io.observe(e)}
if(location.hash)requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'}));
}
