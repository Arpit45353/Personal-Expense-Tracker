const $ = id => document.getElementById(id);
let transactions = JSON.parse(localStorage.getItem('expenseTransactions') || '[]');
const money = n => n.toLocaleString('en-IN', {style:'currency', currency:'INR'});
function today(){ const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
$('date').value = today();
function render(){
  let income = 0, expense = 0;
  transactions.forEach(t => { if(t.type === 'income') income += t.amount; else expense += t.amount; });
  $('income').textContent = money(income);
  $('expense').textContent = money(expense);
  $('balance').textContent = money(income-expense);
  $('history').replaceChildren();
  const visible = transactions.filter(t => $('filter').value === 'all' || t.type === $('filter').value);
  $('empty').hidden = visible.length > 0;
  visible.forEach(t => {
    const row = $('history').insertRow();
    [t.date,t.description,t.category,(t.type === 'income' ? '+' : '-') + money(t.amount)].forEach((value,i) => {
      const cell = row.insertCell(); cell.textContent = value;
      if(i===3) cell.className = t.type === 'income' ? 'positive' : 'negative';
    });
    const button = document.createElement('button'); button.textContent = 'Delete'; button.className = 'delete';
    button.onclick = () => { transactions = transactions.filter(item => item.id !== t.id); save(); };
    row.insertCell().append(button);
  });
}
function save(){ localStorage.setItem('expenseTransactions', JSON.stringify(transactions)); render(); }
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const description = $('description').value.trim();
  const amount = Number($('amount').value);
  if(!description || !Number.isFinite(amount) || amount <= 0) return;
  transactions.unshift({id:Date.now(), description, amount, type:$('type').value, category:$('category').value, date:$('date').value});
  save(); e.target.reset(); $('date').value = today();
});
$('filter').addEventListener('change', render);
render();
