// Formatação BR
const nfBRL0 = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
let compact;
try{
  compact = new Intl.NumberFormat('pt-BR',{notation:'compact',compactDisplay:'long',maximumFractionDigits:2});
}catch(e){
  compact = {format:n=>n>=1_000_000_000?(n/1_000_000_000).toFixed(1)+' bilhões':n>=1_000_000?(n/1_000_000).toFixed(1)+' milhões':n>=1_000?(n/1_000).toFixed(1)+' mil':n};
}

// Limpar caracteres
function apenasDigitos(str){return(str.replace(/[^\d]/g,''))||'';}

// Atualiza campo de valor com formatação e tooltip
function formatarCampoValor(el, escalaEl){
  const digitos = apenasDigitos(el.value);
  if(!digitos){escalaEl.textContent='—'; el.title='—'; return 0;}
  const numero = parseInt(digitos,10);
  el.value = numero.toLocaleString('pt-BR');
  el.title = `Valor exato: R$ ${numero.toLocaleString('pt-BR')}`;
  const textoEscala = numero>=1000?compact.format(numero):numero.toLocaleString('pt-BR');
  escalaEl.textContent = `≈ ${textoEscala}`;
  return numero;
}

// Cálculo VSYNC e Cliente
function calcularCore(valor, pctVSYNC){
  if(pctVSYNC < 25) pctVSYNC = 25;
  if(pctVSYNC > 30) pctVSYNC = 30;
  const vsync = valor * (pctVSYNC / 100);
  const cliente = valor - vsync;
  return {vsync, cliente};
}

function atualizar(){
  const valorEl = document.getElementById('valor');
  const escalaEl = document.getElementById('escala');
  const pctEl = document.getElementById('porcentagem');
  const bruto = formatarCampoValor(valorEl, escalaEl);
  let pct = parseFloat(pctEl.value || 30);
  document.getElementById('pctLabel').textContent = `${pct}%`;

  const {vsync,cliente} = calcularCore(bruto, pct);
  document.getElementById('outVsync').textContent = nfBRL0.format(Math.floor(vsync));
  document.getElementById('outCliente').textContent = nfBRL0.format(Math.floor(cliente));
}

// Botões rápidos
function setupBotoes(){
  document.getElementById('btnNormal').addEventListener('click',()=>{document.getElementById('porcentagem').value=30; atualizar();});
  document.getElementById('btnParceria').addEventListener('click',()=>{document.getElementById('porcentagem').value=25; atualizar();});
}

window.addEventListener('DOMContentLoaded',()=>{
  const valorEl=document.getElementById('valor');
  const pctEl=document.getElementById('porcentagem');
  const btn=document.getElementById('btnCalc');
  valorEl.addEventListener('input',atualizar);
  pctEl.addEventListener('input',atualizar);
  btn.addEventListener('click',atualizar);
  setupBotoes();
  atualizar();
});
