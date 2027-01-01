/* Consentimento Medida Obra: nenhum cookie/script não essencial antes do aceite.
   Scripts futuros de medição/publicidade devem usar data-consent-src e só carregam após aceite.
   A escolha fica apenas neste aparelho (localStorage), sem envio ao portal. */
(function(){
"use strict";
var CHAVE="medida-obra-consentimento-v1",memoria=null;
function ler(){try{return localStorage.getItem(CHAVE)}catch(e){return memoria}}
function gravar(v){memoria=v;try{localStorage.setItem(CHAVE,v)}catch(e){}}
function carregarPermitidos(){
 document.querySelectorAll("script[data-consent-src]").forEach(function(s){
  if(s.dataset.carregado)return;s.dataset.carregado="1";
  var n=document.createElement("script");n.src=s.dataset.consentSrc;n.async=true;
  document.head.appendChild(n);});
}
function aplicar(escolha){
 window.MOConsentimento=escolha;
 document.dispatchEvent(new CustomEvent("mo-consentimento",{detail:escolha}));
 if(escolha==="aceito")carregarPermitidos();
}
function banner(){
 if(document.getElementById("mo-banner"))return;
 var d=document.createElement("div");d.id="mo-banner";d.className="mo-banner";
 d.setAttribute("role","region");d.setAttribute("aria-label","Aviso de cookies e consentimento");
 d.innerHTML='<p><strong>Cookies e medição:</strong> guardamos apenas o registro da sua escolha neste aparelho. '+
 'Cookies de publicidade e medição de audiência só serão ativados se você aceitar. Recusar não bloqueia nenhuma calculadora. '+
 '<a href="/privacidade.html">Política de privacidade</a></p>'+
 '<div class="mo-banner-botoes">'+
 '<button type="button" id="mo-recusar">Recusar</button>'+
 '<button type="button" id="mo-aceitar">Aceitar</button></div>';
 document.body.appendChild(d);
 document.getElementById("mo-aceitar").addEventListener("click",function(){gravar("aceito");d.remove();aplicar("aceito")});
 document.getElementById("mo-recusar").addEventListener("click",function(){gravar("recusado");d.remove();aplicar("recusado")});
}
function iniciar(){
 var escolha=ler();
 if(escolha==="aceito"||escolha==="recusado")aplicar(escolha);else banner();
 document.querySelectorAll("[data-mo-preferencias]").forEach(function(b){
  b.addEventListener("click",function(){banner();
   var r=document.getElementById("mo-recusar");if(r)r.focus();});});
}
window.MOReverConsentimento=banner;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
})();
