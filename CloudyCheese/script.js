(() => {
'use strict';
const PRICE=10000, TARGET={thai:38,matcha:37};
const DEFAULT={stock:{thai:38,matcha:37},cost:{thai:3654,matcha:3654},capital:500000,transactions:[]};
const KEY='cloudy_cheese_demo_standalone_v2';
const names={thai:'Thai Tea Cream Cheese',matcha:'Matcha Cream Cheese'};
const $=id=>document.getElementById(id);
const rupiah=n=>'Rp'+Math.round(Number(n)||0).toLocaleString('id-ID');
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function load(){
 try{
  const raw=JSON.parse(localStorage.getItem(KEY));
  if(raw&&raw.stock&&raw.cost&&Array.isArray(raw.transactions))
   return {...structuredClone(DEFAULT),...raw,stock:{...DEFAULT.stock,...raw.stock},cost:{...DEFAULT.cost,...raw.cost}};
 }catch(e){}
 return structuredClone(DEFAULT);
}
let state=load(),lastReceipt=null;
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function qtyOf(x,k){return Number(x[k==='thai'?'qtyThai':'qtyMatcha'])||0;}
function totalQty(x){return qtyOf(x,'thai')+qtyOf(x,'matcha');}
function productText(x){
 const a=[];
 if(qtyOf(x,'thai'))a.push(`Thai Tea × ${qtyOf(x,'thai')}`);
 if(qtyOf(x,'matcha'))a.push(`Matcha × ${qtyOf(x,'matcha')}`);
 return a.join(', ');
}
function totals(){
 const t={revenue:0,cups:0,cost:0,thai:0,matcha:0};
 state.transactions.forEach(x=>{
  const qt=qtyOf(x,'thai'),qm=qtyOf(x,'matcha');
  t.thai+=qt;t.matcha+=qm;t.cups+=qt+qm;t.revenue+=Number(x.total)||0;
  t.cost+=qt*state.cost.thai+qm*state.cost.matcha;
 });
 return {...t,profit:t.revenue-t.cost};
}
function fmtDate(d){return new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});}
function transactionRows(list,limit){
 return (limit?list.slice(0,limit):list).map(x=>`<tr>
 <td><b>${escapeHTML(x.id)}</b></td><td>${fmtDate(x.date)}</td>
 <td>${escapeHTML(productText(x))}</td><td>${totalQty(x)}</td>
 <td><b>${rupiah(x.total)}</b></td><td>${escapeHTML(x.payment)}</td>
 <td><button class="text-btn" data-receipt="${escapeHTML(x.id)}">Struk</button> <button class="text-btn" data-delete="${escapeHTML(x.id)}">Hapus</button></td></tr>`).join('');
}
function render(){
 const t=totals();
 $('stat-revenue').textContent=rupiah(t.revenue);$('stat-count').textContent=state.transactions.length;
 $('stat-sold').innerHTML=`${t.cups} <i>cup</i>`;$('stat-profit').textContent=rupiah(t.profit);
 $('thai-count').textContent=`${t.thai} / ${TARGET.thai}`;$('matcha-count').textContent=`${t.matcha} / ${TARGET.matcha}`;
 $('thai-progress').style.width=Math.min(100,t.thai/TARGET.thai*100)+'%';
 $('matcha-progress').style.width=Math.min(100,t.matcha/TARGET.matcha*100)+'%';
 $('target-percent').textContent=Math.round(t.cups/75*100)+'%';$('total-progress').style.width=Math.min(100,t.cups/75*100)+'%';
 const sorted=[...state.transactions].sort((a,b)=>new Date(b.date)-new Date(a.date));
 $('recent-body').innerHTML=transactionRows(sorted,5);$('recent-empty').style.display=sorted.length?'none':'block';
 const q=$('transaction-search').value.toLowerCase(),pay=$('payment-filter').value;
 const filtered=sorted.filter(x=>(x.id.toLowerCase().includes(q)||productText(x).toLowerCase().includes(q)||String(x.customer||'').toLowerCase().includes(q))&&(pay==='all'||x.payment===pay));
 $('transactions-body').innerHTML=transactionRows(filtered);$('transactions-empty').style.display=filtered.length?'none':'block';
 $('stock-thai').textContent=state.stock.thai;$('stock-matcha').textContent=state.stock.matcha;
 $('stock-thai-input').value=state.stock.thai;$('stock-matcha-input').value=state.stock.matcha;
 $('report-revenue').textContent=rupiah(t.revenue);$('report-cost').textContent=rupiah(t.cost);
 $('report-profit').textContent=rupiah(t.profit);$('report-cups').textContent=t.cups;
 $('capital-input').value=state.capital;$('cost-thai-input').value=state.cost.thai;$('cost-matcha-input').value=state.cost.matcha;
 $('capital-result').textContent=rupiah(state.capital+t.profit);
 $('product-report-body').innerHTML=['thai','matcha'].map(k=>{
  const qty=t[k],rev=qty*PRICE,cost=qty*state.cost[k];
  return `<tr><td><b>${names[k]}</b></td><td>${qty} cup</td><td>${rupiah(rev)}</td><td>${rupiah(cost)}</td><td><b>${rupiah(rev-cost)}</b></td></tr>`;
 }).join('');
 $('report-summary').innerHTML=`Total transaksi: <b>${state.transactions.length}</b><br>Total produk terjual: <b>${t.cups} cup</b><br>Omzet: <b>${rupiah(t.revenue)}</b><br>Total HPP: <b>${rupiah(t.cost)}</b><br>Estimasi laba kotor: <b>${rupiah(t.profit)}</b><br>Modal awal simulasi: <b>${rupiah(state.capital)}</b>`;
}
function go(page){
 document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));
 document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 const labels={dashboard:['OVERVIEW','Dashboard Penjualan'],transactions:['TRANSACTIONS','Riwayat Transaksi'],stock:['INVENTORY','Stok Produk'],reports:['REPORTS','Laporan & Keuangan']};
 $('crumb').textContent=labels[page][0];$('page-title').textContent=labels[page][1];$('sidebar').classList.remove('open');render();
}
function openModal(id){$(id).classList.add('show');$(id).setAttribute('aria-hidden','false');}
function closeModal(id){$(id).classList.remove('show');$(id).setAttribute('aria-hidden','true');}
function startTransaction(product){
 $('transaction-form').reset();
 $('qty-thai').value=product==='thai'?1:0;$('qty-matcha').value=product==='matcha'?1:0;
 $('form-error').textContent='';updateTotal();openModal('transaction-modal');
}
function updateTotal(){
 const qt=Math.max(0,Number($('qty-thai').value)||0),qm=Math.max(0,Number($('qty-matcha').value)||0);
 const total=(qt+qm)*PRICE,paid=Number($('amount-paid').value)||0;
 $('order-total').textContent=rupiah(total);$('change-due').textContent=rupiah(Math.max(0,paid-total));
}
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),2400);}
function makeReceipt(x){
 lastReceipt=x;
 const lines=[];
 if(qtyOf(x,'thai'))lines.push(`<div class="receipt-line"><span>${names.thai} × ${qtyOf(x,'thai')}</span><b>${rupiah(qtyOf(x,'thai')*PRICE)}</b></div>`);
 if(qtyOf(x,'matcha'))lines.push(`<div class="receipt-line"><span>${names.matcha} × ${qtyOf(x,'matcha')}</span><b>${rupiah(qtyOf(x,'matcha')*PRICE)}</b></div>`);
 const paid=Number(x.paid)||Number(x.total),change=Math.max(0,paid-x.total);
 $('receipt-content').innerHTML=`<div class="receipt-brand"><img src="img/logoCloudy.png" alt="Logo"><h3>Cloudy Cheese</h3><div>Creamy Clouds in Every Sip</div><small>DEMO RECEIPT · BUKAN BUKTI PEMBAYARAN ASLI</small></div>
 <div class="receipt-line"><span>ID Transaksi</span><b>${escapeHTML(x.id)}</b></div>
 <div class="receipt-line"><span>Tanggal</span><span>${fmtDate(x.date)}</span></div>
 <div class="receipt-line"><span>Pelanggan</span><span>${escapeHTML(x.customer||'Umum')}</span></div>
 ${x.phone?`<div class="receipt-line"><span>WhatsApp</span><span>${escapeHTML(x.phone)}</span></div>`:''}
 <hr style="border:0;border-top:1px dashed #ccd7e3">${lines.join('')}
 <div class="receipt-line"><span>Metode pembayaran</span><span>${escapeHTML(x.payment)}</span></div>
 <div class="receipt-line"><span>Uang diterima</span><span>${rupiah(paid)}</span></div>
 <div class="receipt-line"><span>Kembalian</span><span>${rupiah(change)}</span></div>
 <div class="receipt-line receipt-total"><span>TOTAL</span><b>${rupiah(x.total)}</b></div>
 <div class="receipt-thanks">Terima kasih telah membeli Cloudy Cheese ☁<br>Semoga harimu creamy!</div>`;
 openModal('receipt-modal');
}
$('today').textContent=new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});
document.querySelectorAll('.nav-link').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
document.querySelectorAll('[data-quick]').forEach(b=>b.addEventListener('click',()=>startTransaction(b.dataset.quick)));
$('quick-add').addEventListener('click',()=>startTransaction());
$('add-transaction').addEventListener('click',()=>startTransaction());
$('menu-toggle').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
['qty-thai','qty-matcha','amount-paid'].forEach(id=>$(id).addEventListener('input',updateTotal));
$('transaction-form').addEventListener('submit',e=>{
 e.preventDefault();
 const qt=Number($('qty-thai').value),qm=Number($('qty-matcha').value),qty=qt+qm;
 const paid=Number($('amount-paid').value)||0,total=qty*PRICE,err=$('form-error');
 err.textContent='';
 if(!Number.isInteger(qt)||!Number.isInteger(qm)||qt<0||qm<0){err.textContent='Jumlah masing-masing produk harus berupa bilangan bulat 0 atau lebih.';return;}
 if(qty<1){err.textContent='Masukkan jumlah minimal satu cup dari salah satu varian.';return;}
 if(qt>state.stock.thai){err.textContent=`Stok Thai Tea tidak cukup. Sisa stok ${state.stock.thai} cup.`;return;}
 if(qm>state.stock.matcha){err.textContent=`Stok Matcha tidak cukup. Sisa stok ${state.stock.matcha} cup.`;return;}
 if(paid>0&&paid<total){err.textContent='Uang diterima kurang dari total pembayaran.';return;}
 const x={id:'CC-'+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:$('customer-name').value.trim(),phone:$('customer-phone').value.trim(),qtyThai:qt,qtyMatcha:qm,qty,total,payment:$('payment').value,paid:paid||total};
 state.stock.thai-=qt;state.stock.matcha-=qm;state.transactions.push(x);save();render();closeModal('transaction-modal');makeReceipt(x);toast('Transaksi demo berhasil disimpan.');
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-receipt]');
 if(b){const x=state.transactions.find(t=>t.id===b.dataset.receipt);if(x)makeReceipt(x);}
 const del=e.target.closest('[data-delete]');
 if(del){
  const x=state.transactions.find(t=>t.id===del.dataset.delete);
  if(x&&confirm('Hapus transaksi '+x.id+'? Stok akan dikembalikan.')){
   state.stock.thai+=qtyOf(x,'thai');state.stock.matcha+=qtyOf(x,'matcha');
   state.transactions=state.transactions.filter(t=>t.id!==x.id);save();render();toast('Transaksi demo dihapus dan stok dikembalikan.');
  }
 }
 const sb=e.target.closest('[data-stock]');
 if(sb){const k=sb.dataset.stock;state.stock[k]=Math.max(0,state.stock[k]+Number(sb.dataset.change));save();render();}
 const sv=e.target.closest('[data-save-stock]');
 if(sv){const k=sv.dataset.saveStock,n=Math.floor(Number($('stock-'+k+'-input').value));if(!Number.isFinite(n)||n<0){toast('Masukkan jumlah stok yang valid.');return;}state.stock[k]=n;save();render();toast('Stok demo berhasil diperbarui.');}
});
$('transaction-search').addEventListener('input',render);$('payment-filter').addEventListener('change',render);
$('reset-stock').addEventListener('click',()=>{state.stock={...DEFAULT.stock};state.transactions=[];save();render();toast('Stok dan transaksi demo dikembalikan ke kondisi awal.');});
$('save-costs').addEventListener('click',()=>{const cap=Math.max(0,Number($('capital-input').value)||0),ct=Math.max(0,Number($('cost-thai-input').value)||0),cm=Math.max(0,Number($('cost-matcha-input').value)||0);state.capital=cap;state.cost={thai:ct,matcha:cm};save();render();toast('Pengaturan modal dan HPP tersimpan.');});
$('print-receipt').addEventListener('click',()=>{
 if(!lastReceipt)return;const paper=$('receipt-content').innerHTML,w=window.open('','_blank','width=420,height=650');
 if(!w){toast('Izinkan pop-up untuk mencetak struk.');return;}
 w.document.write(`<!doctype html><html><head><title>Struk Cloudy Cheese Demo</title><style>body{font:12px Arial;padding:20px;color:#334}.receipt-paper{max-width:340px;margin:auto;border:1px dashed #aaa;padding:16px}.receipt-brand{text-align:center;border-bottom:1px dashed #aaa;padding-bottom:12px}.receipt-brand img{width:60px;height:60px;object-fit:contain}.receipt-brand h3{margin:5px}.receipt-line{display:flex;justify-content:space-between;gap:10px;margin:10px 0}.receipt-total{border-top:1px dashed #aaa;padding-top:12px;font-weight:bold}.receipt-thanks{text-align:center;margin-top:18px}</style></head><body><div class="receipt-paper">${paper}</div><script>window.onload=()=>window.print();<\\/script></body></html>`);
 w.document.close();
});
$('print-report').addEventListener('click',()=>window.print());
$('reset-demo').addEventListener('click',()=>{if(!confirm('Reset semua transaksi, stok, modal, dan HPP demo ke pengaturan awal?'))return;state=structuredClone(DEFAULT);save();render();go('dashboard');toast('Seluruh data simulasi dikembalikan ke kondisi awal.');});
$('transaction-form').addEventListener('reset',()=>setTimeout(updateTotal,0));
window.addEventListener('storage',e=>{if(e.key===KEY){state=load();render();}});
render();
})();