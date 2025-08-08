/ Smart Finance App - all client-side

// --- Navigation ---
const buttons = document.querySelectorAll('.sidebar nav button[data-target]');
const panels = document.querySelectorAll('.panel');
buttons.forEach(b=>b.addEventListener('click', ()=>{
  buttons.forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  const t = b.dataset.target;
  panels.forEach(p=> p.id===t ? p.classList.remove('hidden') : p.classList.add('hidden'));
  document.getElementById('content').scrollTop = 0;
}));

// --- EMI ---
const emiForm = document.getElementById('emiForm');
emiForm.addEventListener('submit', function(e){
  e.preventDefault();
  const p = parseFloat(document.getElementById('loanAmount').value);
  const r = parseFloat(document.getElementById('interestRate').value) / 12 / 100;
  const n = parseFloat(document.getElementById('loanTenure').value);
  const emi = (p*r*Math.pow(1+r, n)) / (Math.pow(1+r, n)-1);
  document.getElementById('emiResult').innerText = isFinite(emi) ? `₹ ${emi.toFixed(2)}` : 'Invalid input';
});

// --- FD ---
document.getElementById('fdForm').addEventListener('submit', function(e){
  e.preventDefault();
  const p = parseFloat(document.getElementById('fdAmount').value);
  const r = parseFloat(document.getElementById('fdRate').value) / 100;
  const t = parseFloat(document.getElementById('fdYears').value);
  const maturity = p * Math.pow(1 + r, t);
  document.getElementById('fdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
});

// --- SIP ---
document.getElementById('sipForm').addEventListener('submit', function(e){
  e.preventDefault();
  const monthly = parseFloat(document.getElementById('sipAmount').value);
  const rate = parseFloat(document.getElementById('sipRate').value) / 100 / 12;
  const months = parseFloat(document.getElementById('sipMonths').value);
  const total = monthly * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate);
  document.getElementById('sipResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
});

// --- RD ---
document.getElementById('rdForm').addEventListener('submit', function(e){
  e.preventDefault();
  const monthly = parseFloat(document.getElementById('rdAmount').value);
  const rate = parseFloat(document.getElementById('rdRate').value) / 100 / 4;
  const quarters = parseFloat(document.getElementById('rdMonths').value) / 3;
  const maturity = monthly * ((Math.pow(1 + rate, quarters) - 1) / (1 - Math.pow(1 + rate, -quarters)));
  document.getElementById('rdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
});

// --- PPF ---
document.getElementById('ppfForm').addEventListener('submit', function(e){
  e.preventDefault();
  const yearly = parseFloat(document.getElementById('ppfAmount').value);
  const rate = parseFloat(document.getElementById('ppfRate').value) / 100;
  const years = parseFloat(document.getElementById('ppfYears').value);
  let total = 0;
  for (let i = 0; i < years; i++) {
    total = (total + yearly) * (1 + rate);
  }
  document.getElementById('ppfResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
});

// --- Currency Converter ---
document.getElementById('currencyForm').addEventListener('submit', function(e){
  e.preventDefault();
  const amount = parseFloat(document.getElementById('currencyAmount').value);
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const result = amount * rate;
      document.getElementById('currencyResult').innerText = isFinite(result) ? `${to} ${result.toFixed(2)}` : 'Invalid';
    })
    .catch(() => {
      document.getElementById('currencyResult').innerText = 'Error fetching rates';
    });
});

// --- Privacy Policy Modal ---
document.addEventListener('DOMContentLoaded', function() {
  const privacyModal = document.getElementById('privacyPolicyModal');
  const privacyBtn = document.querySelector('button[data-target="privacyPolicy"]');
  const privacyCloseBtn = document.getElementById('privacyCloseBtn');
  
  if (privacyModal && privacyBtn && privacyCloseBtn) {
    // Hide by default
    privacyModal.classList.add("hidden");
    
    // Open when menu clicked
    privacyBtn.addEventListener('click', function() {
      privacyModal.classList.remove("hidden");
    });
    
    // Close when close button clicked
    privacyCloseBtn.addEventListener('click', function() {
      privacyModal.classList.add("hidden");
    });
  }
});/ Smart Finance App - all client-side

// --- Navigation ---
const buttons = document.querySelectorAll('.sidebar nav button[data-target]');
const panels = document.querySelectorAll('.panel');
buttons.forEach(b=>b.addEventListener('click', ()=>{
  buttons.forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  const t = b.dataset.target;
  panels.forEach(p=> p.id===t ? p.classList.remove('hidden') : p.classList.add('hidden'));
  document.getElementById('content').scrollTop = 0;
}));

// --- EMI ---
const emiForm = document.getElementById('emiForm');
emiForm.addEventListener('submit', function(e){
  e.preventDefault();
  const p = parseFloat(document.getElementById('loanAmount').value);
  const r = parseFloat(document.getElementById('interestRate').value) / 12 / 100;
  const n = parseFloat(document.getElementById('loanTenure').value);
  const emi = (p*r*Math.pow(1+r, n)) / (Math.pow(1+r, n)-1);
  document.getElementById('emiResult').innerText = isFinite(emi) ? `₹ ${emi.toFixed(2)}` : 'Invalid input';
});

// --- FD ---
document.getElementById('fdForm').addEventListener('submit', function(e){
  e.preventDefault();
  const p = parseFloat(document.getElementById('fdAmount').value);
  const r = parseFloat(document.getElementById('fdRate').value) / 100;
  const t = parseFloat(document.getElementById('fdYears').value);
  const maturity = p * Math.pow(1 + r, t);
  document.getElementById('fdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
});

// --- SIP ---
document.getElementById('sipForm').addEventListener('submit', function(e){
  e.preventDefault();
  const monthly = parseFloat(document.getElementById('sipAmount').value);
  const rate = parseFloat(document.getElementById('sipRate').value) / 100 / 12;
  const months = parseFloat(document.getElementById('sipMonths').value);
  const total = monthly * ((Math.pow(1 + rate, months) - 1) / rate) * (1 + rate);
  document.getElementById('sipResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
});

// --- RD ---
document.getElementById('rdForm').addEventListener('submit', function(e){
  e.preventDefault();
  const monthly = parseFloat(document.getElementById('rdAmount').value);
  const rate = parseFloat(document.getElementById('rdRate').value) / 100 / 4;
  const quarters = parseFloat(document.getElementById('rdMonths').value) / 3;
  const maturity = monthly * ((Math.pow(1 + rate, quarters) - 1) / (1 - Math.pow(1 + rate, -quarters)));
  document.getElementById('rdResult').innerText = isFinite(maturity) ? `₹ ${maturity.toFixed(2)}` : 'Invalid input';
});

// --- PPF ---
document.getElementById('ppfForm').addEventListener('submit', function(e){
  e.preventDefault();
  const yearly = parseFloat(document.getElementById('ppfAmount').value);
  const rate = parseFloat(document.getElementById('ppfRate').value) / 100;
  const years = parseFloat(document.getElementById('ppfYears').value);
  let total = 0;
  for (let i = 0; i < years; i++) {
    total = (total + yearly) * (1 + rate);
  }
  document.getElementById('ppfResult').innerText = isFinite(total) ? `₹ ${total.toFixed(2)}` : 'Invalid input';
});

// --- Currency Converter ---
document.getElementById('currencyForm').addEventListener('submit', function(e){
  e.preventDefault();
  const amount = parseFloat(document.getElementById('currencyAmount').value);
  const from = document.getElementById('fromCurrency').value;
  const to = document.getElementById('toCurrency').value;

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const result = amount * rate;
      document.getElementById('currencyResult').innerText = isFinite(result) ? `${to} ${result.toFixed(2)}` : 'Invalid';
    })
    .catch(() => {
      document.getElementById('currencyResult').innerText = 'Error fetching rates';
    });
});

// --- Privacy Policy Modal ---
document.addEventListener('DOMContentLoaded', function() {
  const privacyModal = document.getElementById('privacyPolicyModal');
  const privacyBtn = document.querySelector('button[data-target="privacyPolicy"]');
  const privacyCloseBtn = document.getElementById('privacyCloseBtn');
  
  if (privacyModal && privacyBtn && privacyCloseBtn) {
    // Hide by default
    privacyModal.classList.add("hidden");
    
    // Open when menu clicked
    privacyBtn.addEventListener('click', function() {
      privacyModal.classList.remove("hidden");
    });
    
    // Close when close button clicked
    privacyCloseBtn.addEventListener('click', function() {
      privacyModal.classList.add("hidden");
    });
  }
});