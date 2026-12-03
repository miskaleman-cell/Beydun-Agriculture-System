const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const fn=html.slice(html.indexOf('function _restoreStockForInvoices('),html.indexOf('// ── فحص ارتباط المرتجعات'));
function harness(qty=10){
 const item={id:1,name:'TEST',pkg:'1 LT',dep:1,qty};
 const ctx={salesLog:[
  {invNo:'A',name:'TEST',pkg:'1 LT',dep:1,qty:2,price:10},
  {invNo:'B',name:'TEST',pkg:'1 LT',dep:1,qty:3,price:10}],
  db:[item],movements:[],audit:[],currentLang:'ar',
  _findDbItem:(n,p,d)=>ctx.db.find(x=>x.name===n&&x.pkg===p&&Number(x.dep)===Number(d)),
  _stockAddResult:(a,b)=>{a=Number(a);b=Number(b);return Number.isFinite(a)&&a>=0&&Number.isFinite(b)&&b>0?{before:a,after:a+b}:null;},
  addAudit:(...a)=>ctx.audit.push(a),todayStr:()=> '2026-12-03',showToast:()=>{}};
 vm.createContext(ctx);vm.runInContext(fn,ctx);return ctx;
}
// Combined restore sums all selected invoices for same product.
let c=harness();assert.strictEqual(c._restoreStockForInvoices(['A','B']),true);assert.strictEqual(c.db[0].qty,15);assert.strictEqual(c.movements.length,2);
// Invalid row in later invoice must leave every stock row untouched.
c=harness(10);c.salesLog[1].qty='not-a-number';assert.strictEqual(c._restoreStockForInvoices(['A','B']),false);assert.strictEqual(c.db[0].qty,10);assert.strictEqual(c.movements.length,0);
// Missing product is not partially applied but follows existing missing-item audit path.
c=harness();c.db=[];assert.strictEqual(c._restoreStockForInvoices(['A','B']),true);assert.strictEqual(c.movements.length,0);assert.strictEqual(c.audit.length,2);
console.log('V20.66 isolated restore tests: 3 passed');
