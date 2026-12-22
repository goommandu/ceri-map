/* 메인 페이지: 지구본, 미리보기 패널, 월 선택. 모든 숫자는 data.js의 연구 자료에서 읽는다. */
{
const $=i=>document.getElementById(i),D=CERI_DATA,M=D.meta.months,T=CERI.T,TH=D.meta.threshold,ISO=D.meta.countries.map(c=>c.iso3);
const A=M.indexOf('2020-01'),Z=M.length-1,PICK=['USA','CHN','KOR','JPN','DEU'],HEX={high:'#e4574f',mid:'#e89a3c',low:'#9fa6b4',none:'#d3d6dd'};
let m=M.indexOf('2022-03'),c='DEU',timer=0;
/* 화면용 세 단계는 연구의 네 유형을 묶은 것이다: 높음=A, 상승=B 또는 C, 낮음=D */
const level=(i,t)=>{const a=D.gpr_z[i][t],b=D.ceri1[i][t];return a==null||b==null?'none':a>=TH&&b>=TH?'high':a>=TH||b>=TH?'mid':'low'};
const count=t=>{const o={high:0,mid:0,low:0,none:0};for(const i of ISO)o[level(i,t)]++;return o};
const over=[];for(let t=A;t<=Z;t++){const o=count(t);over.push(o.high+o.mid)}
const f=v=>v==null?T('계산 안 됨','n/a'):v.toFixed(2).replace('-','−'),dot=t=>M[t].replace('-','.');
const name=()=>({high:T('높은 위험','High risk'),mid:T('상승한 위험','Elevated risk'),low:T('낮은 위험','Low risk'),none:T('계산 안 됨','Not computed')});
const g=CERI.globe($('globe'),{lon:-8,lat:24,spin:2.2,color:i=>HEX[level(i,m)],pick:i=>{c=i;render();g.turn([CERI.POS[i][0]-18,CERI.POS[i][1]])},frame:o=>{
 const p=o.project(CERI.POS[c]),on=p.z>.12,s=$('orb').clientWidth,l=$('tag');l.style.opacity=on?1:0;$('lead').style.opacity=on?1:0;if(!on)return;
 const w=l.offsetWidth,right=p.x<s*.5,x=Math.max(0,Math.min(s-w,right?p.x-w-46:p.x+46)),y=Math.max(4,p.y-74);
 l.style.transform=`translate(${x}px,${y}px)`;$('lead').innerHTML=`<path d="M${p.x} ${p.y}L${right?x+w:x} ${y+20}"/><circle cx="${p.x}" cy="${p.y}" r="4"/>`}});
const line=()=>{const s=$('spark'),w=s.clientWidth,h=s.clientHeight;if(!w)return;const n=over.length,mx=34,X=i=>3+i/(n-1)*(w-6),Y=v=>h-18-v/mx*(h-26),p=over.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');const k=m-A;
 s.innerHTML=`<defs><linearGradient id="gr" x2="0" y2="1"><stop stop-color="#e85b55" stop-opacity=".28"/><stop offset="1" stop-color="#e85b55" stop-opacity="0"/></linearGradient></defs><path d="${p}L${X(n-1)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="url(#gr)"/><path d="M3 ${Y(0)}H${w-3}" stroke="var(--line)"/><path d="${p}" fill="none" stroke="#e85b55" stroke-width="1.8" stroke-linejoin="round"/><path d="M${X(k)} 4V${Y(0)}" stroke="var(--ink)" stroke-opacity=".35"/><circle cx="${X(k)}" cy="${Y(over[k])}" r="4.5" fill="#e85b55" stroke="var(--card)" stroke-width="2"/><text x="3" y="${h-3}">2020</text><text x="${w-3}" y="${h-3}" text-anchor="end">2026</text>`};
const bars=()=>{const s=$('bars'),w=s.clientWidth,h=s.clientHeight;if(!w)return;const v=[];for(let t=m-35;t<=m;t++)v.push(D.ceri1[c][t]);const mx=Math.max(3,...v.map(x=>Math.abs(x||0))),b=w/36,y=h/2;
 s.innerHTML=`<path d="M0 ${y}H${w}" stroke="var(--line)"/>`+v.map((x,i)=>x==null?'':`<rect x="${i*b+1}" width="${Math.max(1.5,b-2)}" y="${x>0?y-x/mx*y:y}" height="${Math.max(1,Math.abs(x)/mx*y)}" rx="1" fill="${x>=TH?'#e85b55':'var(--grey)'}"/>`).join('')+`<path d="M0 ${y-TH/mx*y}H${w}" stroke="var(--sub)" stroke-dasharray="4 3"/>`};
function render(){const o=count(m),N=name();$('mon').textContent=dot(m);$('num').textContent=o.high+o.mid;
 $('lv').innerHTML=['high','mid','low','none'].map(k=>`<li><i style="background:${HEX[k]}"></i>${N[k]}<b>${o[k]}</b></li>`).join('');
 $('list').innerHTML=PICK.map(i=>`<li><button data-c="${i}" aria-pressed="${i===c}"><i style="background:${HEX[level(i,m)]}"></i>${CERI.name(i)}<b>${f(D.ceri1[i][m])}</b></button></li>`).join('');
 $('bt').textContent=T(`${CERI.name(c)} CERI 1.0`,`${CERI.name(c)} CERI 1.0`);$('bs').textContent=`${dot(m-35)}~${dot(m)}`;
 $('tag').innerHTML=`<b><i style="background:${HEX[level(c,m)]}"></i>${CERI.name(c)}</b>GPR z ${f(D.gpr_z[c][m])}<br>CERI 1.0 ${f(D.ceri1[c][m])}`;
 $('t').value=m;$('t').setAttribute('aria-valuetext',dot(m));$('tm').textContent=dot(m);
 for(const a of document.querySelectorAll('.go'))a.href=CERI.url('dashboard',`${M[m]}-${c}-c1`);line();bars();g.redraw()}
const go=t=>{m=Math.max(A,Math.min(Z,t));render();g.recolor()};
const ico=()=>{$('play').innerHTML=timer?'<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M3 1l12 7-12 7z"/></svg>';$('play').setAttribute('aria-label',timer?T('멈춤','Pause'):T('재생','Play'))},stop=()=>{clearInterval(timer);timer=0;ico()};
$('play').onclick=()=>{if(timer)return stop();if(m===Z)m=A;timer=setInterval(()=>m>=Z?stop():go(m+1),520);ico()};
$('t').min=A;$('t').max=Z;$('t').oninput=e=>{stop();go(+e.target.value)};
$('yr').innerHTML=[2020,2021,2022,2023,2024,2025,2026].map(y=>`<span style="left:${(M.indexOf(y+'-01')-A)/(Z-A)*100}%">${y}</span>`).join('');
$('list').onclick=e=>{const b=e.target.closest('[data-c]');if(b){c=b.dataset.c;render();g.turn([CERI.POS[c][0]-18,CERI.POS[c][1]])}};
document.addEventListener('ceri:lang',()=>{ico();render()});new ResizeObserver(()=>{line();bars()}).observe($('spark'));
ico();render();document.fonts?.ready.then(render);
}
