/* Probador en la tienda (studiogolda.com.ar).
   Este archivo es la "cáscara": rutas de producto, botón "¿Cuál es mi talle?", ventana y controles.
   El dibujo (prendas, maniquí, talles) se copia de probador.html al correr build.py. No editar gp.js a mano. */
(function(){
if(!document.getElementById("gp-btn-css")){const c=document.createElement("style");c.id="gp-btn-css";c.textContent=".gt-btn{background:#f6d6dc!important;color:#5a3527!important;border:1.5px solid #5a3527!important;border-radius:14px!important;margin:10px 0!important;padding:14px 18px!important;font-weight:600!important;letter-spacing:.06em!important;box-shadow:0 2px 0 #5a3527!important;transition:transform .15s,box-shadow .15s!important}.gt-btn:hover{transform:translateY(1px);box-shadow:0 1px 0 #5a3527!important;background:#f1c6ce!important}.gt-btn *{color:#5a3527!important}";(document.head||document.documentElement).appendChild(c)}

/* ---------- rutas: qué producto de la tienda abre qué modelo ---------- */
const SEXTY="/productos/vestido-sexty-1he1k/",NUDOS="/productos/vestido-nudos/",NUDOS_W="/productos/vestido-nudos-white-lyscu/";
const RUTAS=[
 {re:/\/productos\/vestido-sexty-(1he1k|brown-lq91g|white-1ecap)/,p:"sexty",urls:{"Nude":[SEXTY],"Negro":[SEXTY],"Marrón":["/productos/vestido-sexty-brown-lq91g/"],"Blanco":["/productos/vestido-sexty-white-1ecap/"]},def:{"brown-lq91g":"Marrón","white-1ecap":"Blanco"}},
 {re:/\/productos\/vestido-grey(\/|-brown-ql3pb)/,p:"grey"},
 {re:/\/productos\/vestido-nudos(\/|-white-lyscu|-nude-jubni)/,p:"nudos",urls:{"Blanco":[NUDOS,NUDOS_W],"Marrón":[NUDOS,NUDOS_W],"Negro":[NUDOS_W],"Beige y negro":[NUDOS],"Nude":["/productos/vestido-nudos-nude-jubni/"]},def:{"nude-jubni":"Nude"}},
 {re:/\/productos\/vestido-dolmen-1mppf/,p:"dolmen"},
 {re:/\/productos\/vestido-hada-1jr28/,p:"hada"},
 {re:/\/productos\/vestido-kyle-xyb2r/,p:"kyle"},
 {re:/\/productos\/vestido-chez-2zuv2/,p:"chez"},
 {re:/\/productos\/vestido-text-1sfsi/,p:"text"},
 {re:/\/productos\/vestido-fort-1gror/,p:"fort"},
 {re:/\/productos\/vestido-fort-corto-6u8vo/,p:"fortcorto"},
 {re:/\/productos\/vestido-fun-1ppt5/,p:"fun"},
 {re:/\/productos\/vestido-met-im2p8/,p:"met"},
 {re:/\/productos\/vestido-tribeca-1eew0/,p:"tribeca"},
 {re:/\/productos\/vestido-york-897kq/,p:"york"},
 {re:/\/productos\/vestido-suip-(1yrf3|copia-1p9yi)/,p:"suip"},
 {re:/\/productos\/vestido-rose-breteles-regulables-t6tu9/,p:"romanticb"},
 {re:/\/productos\/vestido-rose-n3q5n/,p:"romanticm"},
 {re:/\/productos\/vestido-relish-1v2jd/,p:"relish"},
 {re:/\/productos\/bikini-iam-(163kc|copia-1itjs)/,p:"iam"},
 {re:/\/productos\/bikini-hoff-1b85r/,p:"hoff"},
 {re:/\/productos\/entero-mug/,p:"mug"},
 {re:/\/productos\/vestido-lace-t9zqf/,p:"lacelargo"},
 {re:/\/productos\/vestido-con-capita-lace-largo-copia-1xu4y/,p:"lacecorto"},
 {re:/\/productos\/vestido-svl-15vki/,p:"svl"},
 {re:/\/productos\/vestido-eclipse-1vf1c/,p:"eclipse"},
 {re:/\/productos\/dress-emi/,p:"emilia"},
 {re:/\/productos\/dress-fire/,p:"fire"},
 {re:/\/productos\/dress-frunce-largo/,p:"frunce"},
 {re:/\/productos\/dress-hook-on9sw/,p:"hook"},
 {re:/\/productos\/dress-cami-corto-negro-blanco-rojo-piel/,p:"iconic"},
 {re:/\/productos\/dress-cami-largo-blanco-negro-rojo/,p:"iconiclargo"},
 {re:/\/productos\/dress-cami-animal-print-corto/,p:"iconicanimal"},
 {re:/\/productos\/dress-cami-animal-print-largo/,p:"camianimallargo"},
 {re:/\/productos\/dress-animal-short1/,p:"animalencaje"},
 {re:/\/productos\/dress-lazo/,p:"lazo"},
 {re:/\/productos\/dress-mirage-largo/,p:"mirage"},
 {re:/\/productos\/vestido-mist-white-sfq3r/,p:"mist"},
 {re:/\/productos\/vestido-muse/,p:"muse"},
 {re:/\/productos\/vestido-tejido/,p:"pampita"},
 {re:/\/productos\/vestido-sabrina-umlbp/,p:"sabrina"},
 {re:/\/productos\/vestido-shoulder-copia-tjcu0/,p:"shoulder"},
 {re:/\/productos\/dress-wine-6m7vt/,p:"wine"},
 {re:/\/productos\/corset-moon/,p:"moon"},
 {re:/\/productos\/corset-basic/,p:"basic"},
 {re:/\/productos\/corset-combat/,p:"combat"},
 {re:/\/productos\/corset-red1/,p:"corsetred"},
 {re:/\/productos\/corset-ranger/,p:"ranger"},
 {re:/\/productos\/corset-urban/,p:"urban"},
 {re:/\/productos\/corset-mug/,p:"corsetmug"},
 {re:/\/productos\/corset-rose-ilwiw/,p:"corsetrose"},
 {re:/\/productos\/corset-vivia-1kajs/,p:"vivia"},
 {re:/\/productos\/top-corset-carol/,p:"carol"},
 {re:/\/productos\/top-fria-62kbu/,p:"fria"},
 {re:/\/productos\/reme-soho-13khy/,p:"topsoho"},
 {re:/\/productos\/remera-hook-1ak0z/,p:"tophook"},
 {re:/\/productos\/remera-dolmen-oz8xn/,p:"remeradolmen"},
 {re:/\/productos\/remera-sexty-1b3px/,p:"musculosasexty"},
 {re:/\/productos\/remera-suip-kch4l/,p:"remerasuip"},
 {re:/\/productos\/set-mugly-8qq2z/,p:"setmugly"},
 {re:/\/productos\/set-rose(\/|$)/,p:"setrose"},
 {re:/\/productos\/set-soho-rkj12/,p:"setsoho"},
 {re:/\/productos\/set-so-sex-1bi6s/,p:"setsosex"},
 {re:/\/productos\/set-torera-1jgzd/,p:"torera"},
 {re:/\/productos\/set-shiny-golden/,p:"shiny"},
 {re:/\/productos\/mini-lazo/,p:"minilazo"}
];
const RUTA_PATH=location.pathname;
const R=RUTAS.filter(r=>r.re.test(RUTA_PATH)).pop();
if(!R||window.__gp)return;
window.__gp=1;
const PID=R.p,URLS=R.urls||{};let COLOR_DEF="";
for(const k in (R.def||{}))if(RUTA_PATH.indexOf(k)>=0)COLOR_DEF=R.def[k];

/* elige una variante de la tienda (talle o color) por su texto */
function variante(txt){
  const t=String(txt).toUpperCase();let ok=false;
  [].slice.call(document.querySelectorAll(".js-insta-variant")).forEach(b=>{const a=(b.getAttribute("data-option")||b.getAttribute("title")||b.innerText||"").trim().toUpperCase();if(!ok&&a===t){b.click();ok=true}});
  if(!ok)[].slice.call(document.querySelectorAll(".js-variation-option")).forEach(s=>{[].slice.call(s.options).forEach(o=>{if(o.text.trim().toUpperCase()===t){s.value=o.value;s.dispatchEvent(new Event("change",{bubbles:true}))}})});
}
let caja=null,armado=false;
function cerrar(){if(caja){caja.hidden=true;document.documentElement.style.overflow=""}}
function abrir(){if(!armado)armar();caja.hidden=false;caja.scrollTop=0;document.documentElement.style.overflow="hidden"}
function engancharBoton(){
  const b=document.querySelector(".gt-btn");if(!b)return false;if(b.getAttribute("data-gp"))return true;
  const n=b.cloneNode(true);n.setAttribute("data-gp","1");b.parentNode.replaceChild(n,b);n.addEventListener("click",abrir);return true;
}
/* si la página no tiene el botón "¿Cuál es mi talle?" (productos sin guía de talles cargada), lo agrega el probador */
function crearBoton(){
  if(document.querySelector(".gt-btn"))return engancharBoton();
  const form=document.querySelector("#product_form,.js-product-form");if(!form)return false;
  const b=document.createElement("button");b.type="button";b.className="gt-btn";b.setAttribute("data-gp","1");b.textContent="¿Cuál es mi talle?";b.addEventListener("click",abrir);
  const v=form.querySelector(".js-product-variants");if(v)v.after(b);else form.prepend(b);
  setTimeout(()=>document.querySelectorAll(".gt-btn:not([data-gp])").forEach(x=>x.remove()),8000);
  return true;
}
if(!engancharBoton()){let i=0;const iv=setInterval(()=>{if(engancharBoton())clearInterval(iv);else if(++i>15){clearInterval(iv);crearBoton()}},400)}
{const q=new URLSearchParams(location.search),qt=q.get("gp_talle"),qc=q.get("gp_color");
 if(qt||qc){let i=0;const iv=setInterval(()=>{if(document.querySelector(".js-insta-variant,.js-variation-option")||++i>30){clearInterval(iv);if(qc)variante(qc);if(qt)variante(qt)}},300)}}

function armar(){
armado=true;
const st=document.createElement("style");st.textContent=/*@@CSS@@*/"";document.head.appendChild(st);
caja=document.createElement("div");caja.id="gp";caja.hidden=true;caja.setAttribute("role","dialog");caja.setAttribute("aria-modal","true");caja.setAttribute("aria-label","¿Cuál es mi talle?");
caja.innerHTML='<div class="app"><div class="top"><b>¿Cuál es mi talle?</b><button type="button" class="gp-x" aria-label="Cerrar">×</button></div><section aria-label="Maniquí"><div class="escena"><svg id="gp-svg" viewBox="0 0 100 133" role="img" aria-label="Maniquí con el vestido"></svg><div class="calce" id="gp-calce" aria-live="polite"></div></div><div class="vistas" role="group" aria-label="Vista"><button type="button" data-v="frente" aria-pressed="true">Frente</button><button type="button" data-v="perfil" aria-pressed="false">Perfil</button><button type="button" data-v="espalda" aria-pressed="false">Espalda</button></div></section><section aria-label="Prenda y medidas"><div class="panel"><h1 id="gp-nombre"></h1><div class="colores" id="gp-colores" role="group" aria-label="Color"></div><div class="talles" id="gp-talles" role="group" aria-label="Talle"></div><form id="gp-f" autocomplete="off"><div class="med"><div><label for="gp-busto">Busto</label><div><input id="gp-busto" type="number" inputmode="decimal" min="60" max="140" step="0.5" value="84"><span>cm</span></div></div><div><label for="gp-cintura">Cintura</label><div><input id="gp-cintura" type="number" inputmode="decimal" min="45" max="130" step="0.5" value="64"><span>cm</span></div></div><div><label for="gp-cadera">Cadera</label><div><input id="gp-cadera" type="number" inputmode="decimal" min="70" max="150" step="0.5" value="93"><span>cm</span></div></div><div><label for="gp-altura">Altura</label><div><input id="gp-altura" type="number" inputmode="decimal" min="140" max="195" step="1" value="165"><span>cm</span></div></div></div><div class="cal"><label><input type="radio" name="gp-cal" id="gp-c-cuerpo" checked>Al cuerpo</label><label><input type="radio" name="gp-cal" id="gp-c-comodo">Más cómodo</label></div><button class="probar" type="submit">Ver cómo me queda</button></form><div class="res" aria-live="polite"><p id="gp-r1"></p><p id="gp-r2"></p></div><button type="button" class="elegir" id="gp-elegir">Elegir talle</button><p class="nota">Cargá tus medidas en centímetros. Ilustración orientativa hecha con tus medidas y las de la prenda.</p></div></section></div>';
document.body.appendChild(caja);

/*@@CORE@@*/

/* color inicial: el del producto que se está mirando */
{const t=COLOR_DEF||[].slice.call(document.querySelectorAll(".js-variation-option")).map(s=>s.value).find(v=>P.colores.some(c=>c.n.toUpperCase()===String(v).toUpperCase()));
 const i=P.colores.findIndex(c=>(c.sel||[c.n]).some(x=>x.toUpperCase()===String(t).toUpperCase()));colorI=i<0?0:i}

/* ---------- controles ---------- */
let elegido={t:"M",c:""};
const dibujarPrenda=dibujar;
dibujar=function(){dibujarPrenda();const t=talleVer||TS[recomendar(medidas,$("c-comodo").checked).i];elegido={t,c:P.colores[colorI].n};$("elegir").textContent="Elegir talle "+t+" · "+elegido.c};
function pintarColores(){$("colores").innerHTML=P.colores.map((c,i)=>`<button type="button" data-c="${i}" aria-pressed="${i===colorI}" aria-label="${c.n}" title="${c.n}"><i style="background:${c.muestra||c.tela}"></i></button>`).join("");$("nombre").textContent=P.nombre;["busto","cintura","cadera"].forEach(k=>{const el=$(k);if(el)el.parentElement.parentElement.style.display=P.medidas&&!P.medidas.includes(k)?"none":""})}
pintarColores();
$("talles").innerHTML=TS.map(t=>`<button type="button" data-t="${t}" aria-pressed="false">${t}</button>`).join("");
$("colores").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;colorI=+b.dataset.c;document.querySelectorAll("#gp-colores button").forEach(x=>x.setAttribute("aria-pressed",x===b));dibujar()});
$("talles").addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;talleVer=b.dataset.t===TS[recomendar(medidas,$("c-comodo").checked).i]?null:b.dataset.t;dibujar()});
function aplicar(){const m=leer();if(!valido(m)){$("r1").textContent="Revisá las medidas: busto 60–140, cintura 45–130, cadera 70–150 y altura 140–195 cm.";$("r1").dataset.rec="";$("r2").textContent="";return}medidas=m;talleVer=null;dibujar()}
$("f").addEventListener("input",aplicar);
$("f").addEventListener("submit",e=>{e.preventDefault();aplicar();$("svg").scrollIntoView({behavior:"smooth",block:"center"})});
/* flechitas para subir y bajar cada medida de a 1 cm; manteniendo apretado, sigue */
const chev=d=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
document.querySelectorAll("#gp .med input").forEach(inp=>{
  const nom=inp.closest("div").parentElement.querySelector("label").textContent;
  const box=document.createElement("div");box.className="flechas";
  box.innerHTML=`<button type="button" data-d="1" aria-label="Subir ${nom}">${chev("M2.5 8L6 4.5 9.5 8")}</button><button type="button" data-d="-1" aria-label="Bajar ${nom}">${chev("M2.5 4L6 7.5 9.5 4")}</button>`;
  inp.parentElement.appendChild(box);
  let tm=null,iv=null;
  const paso=d=>{const mn=+inp.min,mx=+inp.max,v=parseFloat(inp.value)||+inp.defaultValue;const n=Math.min(mx,Math.max(mn,Math.round(v+d)));if(n===v)return;inp.value=n;inp.dispatchEvent(new Event("input",{bubbles:true}))};
  const parar=()=>{clearTimeout(tm);clearInterval(iv);tm=iv=null};
  box.querySelectorAll("button").forEach(b=>{const d=+b.dataset.d;
    b.addEventListener("pointerdown",e=>{e.preventDefault();paso(d);parar();tm=setTimeout(()=>{iv=setInterval(()=>paso(d),90)},400)});
    ["pointerup","pointerleave","pointercancel"].forEach(x=>b.addEventListener(x,parar));
    b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();paso(d)}});
  });
});
const VS=["frente","perfil","espalda"];
function ponerVista(v){
  if(v===vista)return;vista=v;
  document.querySelectorAll("#gp .vistas button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));
  const s=$("svg");s.classList.add("fade");setTimeout(()=>{dibujar();s.classList.remove("fade")},170);
}
document.querySelector("#gp .vistas").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)ponerVista(b.dataset.v)});
let x0=null;
$("svg").addEventListener("pointerdown",e=>{x0=e.clientX});
addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)<40)return;const i=VS.indexOf(vista);ponerVista(VS[(i+(dx<0?1:2))%3])});
addEventListener("keydown",e=>{if(caja.hidden)return;if(e.key==="Escape"){cerrar();return}if(e.target.tagName==="INPUT")return;const i=VS.indexOf(vista);if(e.key==="ArrowRight")ponerVista(VS[(i+1)%3]);if(e.key==="ArrowLeft")ponerVista(VS[(i+2)%3])});
/* en la tienda: el color puede ser una combinación (ej. Negro + Largo) y el talle puede llamarse distinto (ej. S = 1) */
const talleTienda=t=>(P.vt&&P.vt[t])||t;
$("elegir").addEventListener("click",()=>{const col=P.colores[colorI],sel=col.sel||[col.n],tt=talleTienda(elegido.t),u=URLS[elegido.c];
  if(!u||u.some(x=>location.pathname.indexOf(x)>=0)){sel.forEach(variante);if(tt!=="Único")variante(tt);cerrar()}
  else location.href=u[0]+"?gp_talle="+encodeURIComponent(tt)+"&gp_color="+encodeURIComponent(sel[0])});
caja.querySelector(".gp-x").addEventListener("click",cerrar);
medidas=leer();dibujar();
}
})();
