(()=>{
const $=s=>document.querySelector(s),tools=$('#th');
if(tools){const a=document.createElement('a');a.className='ib login';a.href=(location.pathname.includes('/blog/')?'../':'')+'account.html';tools.parentNode.append(a);
const T={en:'Login / Sign up',de:'Anmelden / Registrieren',fr:'Connexion / Inscription',es:'Acceder / Registrarse',it:'Accedi / Registrati',pt:'Entrar / Registar',ne:'लगइन / साइन अप',hi:'लॉगिन / साइन अप',zh:'登录 / 注册',ar:'دخول / تسجيل'};
const set=l=>a.textContent=T[l]||T.en;set(window.smLangCur);document.addEventListener('smlang',e=>set(e.detail))}
const tabs=[...document.querySelectorAll('[role=tab]')];
const pick=i=>tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);document.getElementById('p'+k).hidden=k!=i});
tabs.forEach((t,i)=>t.onclick=()=>pick(i));if(tabs.length)pick(0);
const c=$('#globe');if(!c)return;
const x=c.getContext('2d'),S=840;c.width=c.height=S;
let rot=-.8,drag=null;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pt=(la,lo)=>{la*=Math.PI/180;lo=lo*Math.PI/180+rot;return[S/2+360*Math.cos(la)*Math.sin(lo),S/2-360*Math.sin(la),Math.cos(la)*Math.cos(lo)]};
function draw(){x.clearRect(0,0,S,S);
for(let la=-75;la<=75;la+=15)for(let lo=0;lo<360;lo+=8){const[a,b,z]=pt(la,lo);x.fillStyle=`rgba(99,102,241,${z>0?.3+z*.6:.12})`;x.fillRect(a,b,5,5)}
[[51,10,'Germany'],[28,84,'Nepal']].forEach(([la,lo,n])=>{const[a,b,z]=pt(la,lo);if(z<0)return;x.fillStyle='#06b6d4';x.beginPath();x.arc(a,b,12,0,7);x.fill();x.font='600 30px sans-serif';x.fillStyle=document.body.classList.contains('light')?'#0f172a':'#fff';x.fillText(n,a+18,b)})}
c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>drag=null;
c.onpointermove=e=>{if(drag!==null){rot+=(e.clientX-drag)/150;drag=e.clientX;draw()}};
(function loop(){if(drag===null&&!still)rot+=.003;draw();requestAnimationFrame(loop)})();
})();
