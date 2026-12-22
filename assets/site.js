/* 공통 기능: 언어, 밝기, 머리글, 바닥글. <head>에서 먼저 불러온다. */
window.CERI=(()=>{
const R=document.documentElement,root=R.dataset.root||'.';
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const C={lang:get('ceri-lang','ko')==='en'?'en':'ko'};
R.lang=C.lang;R.dataset.theme=get('ceri-theme','light')==='dark'?'dark':'light';
/* 파일을 두 번 눌러 열어도 페이지가 이어지도록 한다 */
C.url=(p,h)=>root+'/'+(p?p+'/':'')+(location.protocol==='file:'?'index.html':'')+(h?'#'+h:'');
C.T=(ko,en)=>C.lang==='en'?en:ko;
C.EN={AUS:'Australia',BEL:'Belgium',BRA:'Brazil',CAN:'Canada',CHE:'Switzerland',CHL:'Chile',CHN:'China',DEU:'Germany',DNK:'Denmark',ESP:'Spain',FIN:'Finland',FRA:'France',GBR:'United Kingdom',HUN:'Hungary',IDN:'Indonesia',IND:'India',ISR:'Israel',ITA:'Italy',JPN:'Japan',KOR:'South Korea',MEX:'Mexico',MYS:'Malaysia',NLD:'Netherlands',NOR:'Norway',POL:'Poland',PRT:'Portugal',RUS:'Russia',SWE:'Sweden',THA:'Thailand',TUR:'Türkiye',TWN:'Taiwan',USA:'United States',VEN:'Venezuela',ZAF:'South Africa'};
C.NUM={'036':'AUS','056':'BEL','076':'BRA','124':'CAN','756':'CHE','152':'CHL','156':'CHN','276':'DEU','208':'DNK','724':'ESP','246':'FIN','250':'FRA','826':'GBR','348':'HUN','360':'IDN','356':'IND','376':'ISR','380':'ITA','392':'JPN','410':'KOR','484':'MEX','458':'MYS','528':'NLD','578':'NOR','616':'POL','620':'PRT','643':'RUS','752':'SWE','764':'THA','792':'TUR','158':'TWN','840':'USA','862':'VEN','710':'ZAF'};
C.POS={AUS:[134,-25],BEL:[4.6,50.7],BRA:[-52,-10],CAN:[-106,57],CHE:[8.2,46.8],CHL:[-71,-32],CHN:[104,35],DEU:[10.3,51],DNK:[9.4,56],ESP:[-3.6,40.3],FIN:[26,63.5],FRA:[2.5,46.6],GBR:[-1.6,52.8],HUN:[19.4,47.1],IDN:[113.5,-1],IND:[79,22.5],ISR:[34.9,31.3],ITA:[12.2,43],JPN:[138.3,36.5],KOR:[127.9,36.4],MEX:[-102.5,23.8],MYS:[102.2,4],NLD:[5.6,52.3],NOR:[9.2,61.3],POL:[19.3,52.1],PRT:[-8.1,39.6],RUS:[95,62],SWE:[15.5,62],THA:[101,15.5],TUR:[35,39],TWN:[121,23.7],USA:[-98.5,39.5],VEN:[-66,7.2],ZAF:[24.5,-29]};
C.name=i=>C.lang==='en'?C.EN[i]:(window.CERI_DATA.meta.countries.find(c=>c.iso3===i)||{}).name;
/* 한국어 원문 옆의 data-en 속성이 영어 문장이다 */
const swap=()=>{for(const e of document.querySelectorAll('[data-en]')){e._ko??=e.innerHTML;e.innerHTML=C.lang==='en'?e.dataset.en:e._ko}
 for(const e of document.querySelectorAll('[data-en-label]')){e._kl??=e.getAttribute('aria-label');e.setAttribute('aria-label',C.lang==='en'?e.dataset.enLabel:e._kl)}
 for(const b of document.querySelectorAll('.lang button'))b.setAttribute('aria-pressed',b.dataset.l===C.lang);
 const t=document.querySelector('title');if(t.dataset.en)document.title=C.lang==='en'?t.dataset.en:t._ko};
C.apply=swap;
const LOGO='<svg viewBox="300 135 905 671" aria-hidden="true"><clipPath id="cericlip"><path d="M300 130H1210V353H300zM300 584H1210V810H300z"/></clipPath><g clip-path="url(#cericlip)" fill="none" stroke="currentColor"><ellipse cx="766" cy="470.5" rx="327.5" ry="318.5" stroke-width="24"/><ellipse cx="767" cy="470.5" rx="181.5" ry="310" stroke-width="22"/><path d="M768 160V780" stroke-width="24"/><path d="M512 286Q767 348 1020 286M512 651Q767 577 1020 651" stroke-width="18"/></g><path fill="currentColor" d="M557 367H428C360 367 305 415 305 474C305 527 356 573 412 573L557 571V528H425C386 528 354 505 354 472C354 440 388 413 428 413H557zM584 369H815V413H637V448H808V489H637V525H815V569H584zM840 369H1028C1074 369 1106 397 1106 437C1106 476 1074 503 1025 503L1102 571H1028L903 462H1025C1043 462 1054 451 1054 437C1054 423 1043 413 1025 413H890V569H840zM1145 372H1200V572H1145z"/></svg>';
C.header=page=>{const a=(p,h,t)=>`<a href="${C.url(p,h)}"${p===page&&!h?' aria-current="page"':''}>${t}</a>`;
 document.write(`<header class="site"><div><a class="logo" href="${C.url('')}" aria-label="CERI 메인으로" data-en-label="CERI home">${LOGO}<span><i>CENTER FOR ECONOMIC RISK INTELLIGENCE</i>GLOBAL MARKET RISK INDEX</span></a>
<nav aria-label="주 메뉴" data-en-label="Main menu">${a('project','','PROJECT')}${a('project','about','ABOUT CERI')}${a('project','team','TEAM')}${a('dashboard','','DASHBOARD')}</nav>
<button class="round" id="siteTheme" aria-label="밝기 바꾸기" data-en-label="Switch light or dark"><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M5 19l1.7-1.7M17.3 6.7L19 5"/></svg><svg class="moon" viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg></button>
<div class="lang" role="group" aria-label="언어" data-en-label="Language"><button data-l="ko">KO</button><button data-l="en">EN</button></div>
<button class="round burger" aria-label="메뉴" data-en-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h16M4 16h16"/></svg></button></div></header>`);
 const h=document.querySelector('.site');
 h.querySelector('#siteTheme').onclick=()=>{const t=R.dataset.theme==='dark'?'light':'dark';R.dataset.theme=t;put('ceri-theme',t)};
 h.querySelector('.lang').onclick=e=>{const l=e.target.dataset.l;if(!l||l===C.lang)return;C.lang=l;R.lang=l;put('ceri-lang',l);swap();document.dispatchEvent(new Event('ceri:lang'))};
 const b=h.querySelector('.burger');b.onclick=()=>b.setAttribute('aria-expanded',h.classList.toggle('open'));
 h.querySelector('nav').onclick=()=>{h.classList.remove('open');b.setAttribute('aria-expanded',false)}};
C.footer=()=>{document.write(`<footer class="foot"><div><p><b>TEAM CERI</b> &nbsp;Center for Economic Risk Intelligence<br><span data-en="We analyse economic risk and use data to understand change in the world economy.">경제적 위험을 분석하고, 데이터로 세계 경제의 변화를 이해합니다.</span><br><span data-en="GYFL Self-Directed Research Project. Not an official institution or investment advice.">고양외고 자율주제탐구 활동으로 만든 연구 프로젝트이며, 공식 기관이나 투자 조언이 아닙니다.</span></p>
<nav aria-label="바닥글 메뉴" data-en-label="Footer menu"><a href="${C.url('project','about')}">About</a><a href="${C.url('project','method')}">Methodology</a><a href="${C.url('project','team')}">Team</a><a href="${C.url('dashboard')}">Dashboard</a></nav></div></footer>`);
 document.querySelector('title')._ko=document.title;swap()};
return C})();
