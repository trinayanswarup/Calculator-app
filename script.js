let current = '0', previous = '', operator = null, shouldReset = false;

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');
const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function updateDisplay() {
  resultEl.textContent = current;
}

function appendDigit(d) {
  if (shouldReset) { current = d; shouldReset = false; }
  else current = current === '0' ? d : current + d;
  updateDisplay();
}

function appendDot() {
  if (shouldReset) { current = '0.'; shouldReset = false; updateDisplay(); return; }
  if (!current.includes('.')) { current += '.'; updateDisplay(); }
}

function clearActiveOp() {
  document.querySelectorAll('.btn-op').forEach(b => b.classList.remove('active-op'));
}

function setOperator(op) {
  clearActiveOp();
  if (operator && !shouldReset) calculate(true);
  previous = current; operator = op; shouldReset = true;
  expressionEl.textContent = `${previous} ${sym[op]}`;
  document.getElementById(`op-${op}`)?.classList.add('active-op');
}

function calculate(chaining = false) {
  if (!operator || !previous) return;
  const a = parseFloat(previous), b = parseFloat(current);
  let res;
  switch (operator) {
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/': res = b !== 0 ? a / b : 'Error'; break;
  }
  if (!chaining) expressionEl.textContent = `${previous} ${sym[operator]} ${current} =`;
  current = typeof res === 'number' ? parseFloat(res.toFixed(10)).toString() : 'Error';
  operator = null; previous = ''; shouldReset = true;
  clearActiveOp(); updateDisplay();
}

function clearAll() {
  current = '0'; previous = ''; operator = null; shouldReset = false;
  expressionEl.textContent = ''; clearActiveOp(); updateDisplay();
}

function toggleSign() {
  current = (parseFloat(current) * -1).toString();
  updateDisplay();
}

function percent() {
  current = (parseFloat(current) / 100).toString();
  updateDisplay();
}

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') appendDigit(e.key);
  else if (e.key === '.') appendDot();
  else if (e.key === '+') setOperator('+');
  else if (e.key === '-') setOperator('-');
  else if (e.key === '*') setOperator('*');
  else if (e.key === '/') { e.preventDefault(); setOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    updateDisplay();
  }
});