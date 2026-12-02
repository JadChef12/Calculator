// --- État de la calculatrice ---
let acc = null;      // résultat en attente
let op = null;       // opérateur en attente (+, -, ×, ÷)
let cur = '0';       // nombre en cours de saisie
let fresh = true;    // true = le prochain chiffre démarre un nouveau nombre

const display = document.getElementById('display');

// --- Affiche le nombre courant ou l'expression ---
function show() {
  if (op === null && acc === null) {
    display.textContent = cur;
  } else if (fresh) {
    // Opérateur pressé, en attente du prochain nombre
    display.textContent = acc + " " + op + " ";
  } else {
    // En train de saisir : "5 + 3"
    display.textContent = acc + " " + op + " " + cur;
  }
}

// --- Les 4 opérations ---
function calc(a, b, operator) {
  if (operator === '+') return a + b;
  if (operator === '-') return a - b;
  if (operator === '×') return a * b;
  if (operator === '÷') return b === 0 ? null : a / b;  // null = division par zéro
}

// --- Appelée par chaque bouton ---
function press(key) {

  if (key >= '0' && key <= '9') {
    if (fresh) { cur = key; fresh = false; }
    else if (cur === '0') cur = key;
    else if (cur === '-0') cur = '-' + key;
    else cur += key;
  }

  else if (key === '.') {
    if (fresh) { cur = '0.'; fresh = false; }
    else if (!cur.includes('.')) cur += '.';
  }

  else if (key === 'C') {
    acc = null; op = null; cur = '0'; fresh = true;
  }

  else if (key === '±') {
    if (fresh) { cur = '0'; fresh = false; }
    cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur;
  }

  else if (key === '%') {
    cur = String(parseFloat(cur) / 100);
  }

  else if (key === '=') {
    if (op !== null) {
      const result = calc(acc, parseFloat(cur), op);
      cur = result === null ? 'Erreur' : String(round(result));
      acc = null; op = null; fresh = true;
    }
  }

  else {  // +  -  ×  ÷
    if (op !== null && !fresh) {
      const result = calc(acc, parseFloat(cur), op);
      if (result === null) { cur = 'Erreur'; acc = null; op = null; fresh = true; show(); return; }
      cur = String(round(result));
    }
    acc = parseFloat(cur);
    op = key;
    fresh = true;
  }

  show();
}

// --- Évite 0.30000000000000004 ---
function round(n) {
  return parseFloat(n.toFixed(10));
}

// --- Clavier physique (bonus) ---
document.addEventListener('keydown', function (e) {
  const map = { '*': '×', '/': '÷', 'Enter': '=', 'Escape': 'C' };
  const key = map[e.key] || e.key;
  if ('0123456789.+-×÷=C%'.includes(key)) {
    e.preventDefault();
    press(key);
  }
});

show();
