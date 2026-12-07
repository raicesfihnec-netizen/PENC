// PENC: inicialización y sesión Firebase
(function(){
 const cfg={apiKey:'AIzaSyCXRbZrghHeqVl3hIncbG7SWM2Fy4JjUts',authDomain:'penc-43283.firebaseapp.com',projectId:'penc-43283',storageBucket:'penc-43283.firebasestorage.app',messagingSenderId:'11220893194',appId:'1:11220893194:web:ae58d69bd9fdac194569f3',measurementId:'G-C33NMCYDB7'};
 if(!firebase.apps.length)firebase.initializeApp(cfg);const auth=firebase.auth(),db=firebase.firestore(),storage=firebase.storage();
 const $=(s,r=document)=>r.querySelector(s);const user=()=>({name:localStorage.getItem('nombreUsuario')||'Usuario',role:localStorage.getItem('rolUsuario')||'estudiante'});
 async function signOut(){if(confirm('¿Deseas cerrar la sesión?')){try{await auth.signOut()}catch(e){console.warn(e)}['nombreUsuario','rolUsuario','cuentaUsuario','sesionPENC','uidPENC'].forEach(k=>localStorage.removeItem(k));location.href='login.html';}}
 document.addEventListener('DOMContentLoaded',()=>{
  const file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  if(file==='login.html')return;
  auth.onAuthStateChanged(async u=>{if(!u){location.replace('login.html');return;}try{const snap=await db.collection('usuarios').doc(u.uid).get();if(!snap.exists){await auth.signOut();location.replace('login.html');return;}const d=snap.data();if(d.activo===false){await auth.signOut();location.replace('login.html');return;}localStorage.setItem('nombreUsuario',d.nombre||'Usuario');localStorage.setItem('rolUsuario',d.rol||'estudiante');localStorage.setItem('cuentaUsuario',d.cuenta||'');localStorage.setItem('uidPENC',u.uid);localStorage.setItem('sesionPENC','activa');if(file==='admin.html'&&d.rol!=='administrador'){location.replace('index.html');return;}
   const x=user();document.querySelectorAll('[data-user-name]').forEach(e=>e.textContent=x.name);document.querySelectorAll('[data-user-role]').forEach(e=>e.textContent=({estudiante:'Estudiante',docente:'Docente',administrador:'Administrador'}[x.role]||'Usuario'));document.querySelectorAll('[data-user-avatar]').forEach(e=>e.textContent=(x.name.trim()[0]||'U').toUpperCase());document.querySelectorAll('[data-logout]').forEach(e=>e.addEventListener('click',ev=>{ev.preventDefault();signOut()}));document.querySelectorAll('[data-admin-link]').forEach(e=>{if(x.role==='administrador')e.style.display='block'});
   const toggle=$('#menuToggle'),nav=$('#navbarLinks');if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});const op=$('#operationsMenu'),opBtn=$('#operationsToggle');if(op&&opBtn)opBtn.addEventListener('click',e=>{if(innerWidth<=900){e.preventDefault();const open=op.classList.toggle('open');opBtn.setAttribute('aria-expanded',String(open))}});
  }catch(e){console.error('Error verificando perfil PENC',e);location.replace('login.html');}});
 });window.PENC={user,signOut,auth,db,storage};
})();
