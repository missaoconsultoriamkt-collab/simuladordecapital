const itensPadrao=[
  'Moradia','Educação dos filhos','Supermercado','Saúde','Automóveis','Alimentação fora','Lazer','Despesas pessoais','Gastos inesperados','Outros']
const MESES=12
const br=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})
const tbody=document.querySelector('#editableTable tbody')
const totalEl=document.getElementById('grandTotal')
const anosEl=document.getElementById('anos')
const capitalEl=document.getElementById('capital')
const obsEl=document.getElementById('observacao')

function parseNumber(raw){if(!raw)return 0;const s=String(raw).replace(/\./g,'').replace(/,/g,'.');return Number(s)||0}
function addRow(desc='',valor=''){
  const tr=document.createElement('tr')
  tr.innerHTML=`<td><input type="text" value="${desc}"/></td><td><input type="text" class="valor" value="${valor}"/></td><td><button class="remove">Remover</button></td>`
  tbody.appendChild(tr)
}
function computeTotal(){let sum=0;tbody.querySelectorAll('input.valor').forEach(inp=>sum+=parseNumber(inp.value));totalEl.textContent=br.format(sum);return sum}
function computeCapital(){const total=computeTotal();const anos=Number(anosEl.value||0);const cap=total*anos*MESES;capitalEl.textContent=br.format(cap);if(!anos)obsEl.textContent='Informe o tempo em anos';else if(!total)obsEl.textContent='Inclua despesas';else obsEl.textContent=''}

tbody.addEventListener('input',computeCapital)
tbody.addEventListener('click',e=>{if(e.target.classList.contains('remove')){e.target.closest('tr').remove();computeCapital()}})
document.getElementById('addRowBtn').addEventListener('click',()=>addRow())
document.getElementById('clearBtn').addEventListener('click',()=>{tbody.innerHTML='';anosEl.value='';computeCapital()})
anosEl.addEventListener('input',computeCapital)
itensPadrao.forEach(label=>addRow(label,''))
computeCapital()