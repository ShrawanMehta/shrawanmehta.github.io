(()=>{
const $=i=>document.getElementById(i),say=t=>$('msg').textContent=t,C=window.AUTH_CONFIG;
const sb=C.url&&window.supabase?supabase.createClient(C.url,C.anonKey):null;
if(!sb){say('Sign-in is not set up yet.');document.querySelectorAll('[data-a]').forEach(b=>b.disabled=true);return}
let mode='sms',email='';
async function show(s){$('in').hidden=!s;$('out').hidden=!!s;$('files').textContent='';if(!s)return;
 const{data}=await sb.storage.from('materials').list();
 for(const f of data||[]){const{data:u}=await sb.storage.from('materials').createSignedUrl(f.name,300);if(!u)continue;
  const a=Object.assign(document.createElement('a'),{href:u.signedUrl,textContent:f.name,target:'_blank',rel:'noopener'}),li=document.createElement('li');li.append(a);$('files').append(li)}}
sb.auth.onAuthStateChange((ev,s)=>setTimeout(()=>{show(s);if(ev==='PASSWORD_RECOVERY')say('Enter a new password below.')}));
const act={
 login:()=>sb.auth.signInWithPassword({email:$('em').value,password:$('pw').value}),
 signup:async()=>{email=$('em').value;mode='signup';const r=await sb.auth.signUp({email,password:$('pw').value});if(!r.error)say('Check your email, then enter the code.');return r},
 forgot:async()=>{const r=await sb.auth.resetPasswordForEmail($('em').value,{redirectTo:location.origin+location.pathname});if(!r.error)say('If that account exists, a reset email is on its way.');return r},
 sms:async()=>{mode='sms';const r=await sb.auth.signInWithOtp({phone:$('ph').value.replace(/\s/g,'')});if(!r.error)say('Code sent.');return r},
 verify:()=>sb.auth.verifyOtp(mode==='sms'?{phone:$('ph').value.replace(/\s/g,''),token:$('code').value,type:'sms'}:{email,token:$('code').value,type:'signup'}),
 update:async()=>{const r=await sb.auth.updateUser({password:$('np').value});if(!r.error)say('Password saved.');return r},
 logout:()=>sb.auth.signOut()};
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{say('');b.disabled=true;try{const{error}=await act[b.dataset.a]();if(error)say(error.message)}catch(e){say(e.message)}b.disabled=false});
})();
