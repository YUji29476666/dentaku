let currentInput = '';
let expression = '';
let shouldResetDisplay = false;

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay(value) {
  resultEl.textContent = value;
}

function appendNumber(num) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }
  if (currentInput.length >= 12) return;
  currentInput += num;
  updateDisplay(currentInput);
}

function appendDot() {
  if (shouldResetDisplay) {
    currentInput = '0';
    shouldResetDisplay = false;
  }
  if (currentInput.includes('.')) return;
  if (currentInput === '') currentInput = '0';
  currentInput += '.';
  updateDisplay(currentInput);
}

function appendOperator(op) {
  if (currentInput === '' && expression === '') return;

  if (currentInput !== '') {
    expression += currentInput + ' ' + opSymbol(op) + ' ';
    currentInput = '';
  } else {
    expression = expression.trimEnd().slice(0, -1) + opSymbol(op) + ' ';
  }

  expressionEl.textContent = expression;
  shouldResetDisplay = false;
}

function opSymbol(op) {
  const map = { '+': '+', '-': '−', '*': '×', '/': '÷' };
  return map[op] || op;
}

function calculate() {
  if (currentInput === '' && expression === '') return;

  let displayExpr = expression + currentInput;
  if (displayExpr === '') return;

  expressionEl.textContent = displayExpr + ' =';

  let fullExpr = displayExpr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');

  try {
    if (!/^[\d\s\+\-\*\/\.]+$/.test(fullExpr)) throw new Error('Invalid');
    let result = Function('"use strict"; return (' + fullExpr + ')')();
    if (!isFinite(result)) throw new Error('Error');
    result = parseFloat(result.toPrecision(12));
    updateDisplay(result);
    currentInput = String(result);
    expression = '';
    shouldResetDisplay = true;
  } catch {
    updateDisplay('Error');
    currentInput = '';
    expression = '';
    shouldResetDisplay = true;
  }
}

function clearAll() {
  currentInput = '';
  expression = '';
  shouldResetDisplay = false;
  updateDisplay('0');
  expressionEl.textContent = '';
}

function toggleSign() {
  if (currentInput === '' || currentInput === '0') return;
  if (currentInput.startsWith('-')) {
    currentInput = currentInput.slice(1);
  } else {
    currentInput = '-' + currentInput;
  }
  updateDisplay(currentInput);
}

function percentage() {
  if (currentInput === '') return;
  currentInput = String(parseFloat(currentInput) / 100);
  updateDisplay(currentInput);
}

document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
  else if (e.key === '.') appendDot();
  else if (e.key === '+') appendOperator('+');
  else if (e.key === '-') appendOperator('-');
  else if (e.key === '*') appendOperator('*');
  else if (e.key === '/') { e.preventDefault(); appendOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput || '0');
  }
});
