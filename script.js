const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');
const toggleTheme = document.getElementById('toggleTheme');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

buttons.forEach(button => {
  button.addEventListener('click', () => handleInput(button.dataset.value, button.dataset.action));
});

function handleInput(value, action) {
  if (value) {
    display.value += value;
  } else if (action === 'clear') {
    display.value = '';
  } else if (action === 'delete') {
    display.value = display.value.slice(0, -1);
  } else if (action === 'equals') {
    try {
      const result = eval(display.value);
      addHistory(display.value + " = " + result);
      display.value = result;
    } catch {
      display.value = 'Error';
    }
  } else if (action === 'sqrt') {
    display.value = Math.sqrt(display.value);
  } else if (action === 'pow') {
    display.value = Math.pow(display.value, 2);
  } else if (action === 'sin') {
    display.value = Math.sin(toRadians(display.value));
  } else if (action === 'cos') {
    display.value = Math.cos(toRadians(display.value));
  } else if (action === 'tan') {
    display.value = Math.tan(toRadians(display.value));
  } else if (action === 'log') {
    display.value = Math.log10(display.value);
  } else if (action === 'fact') {
    display.value = factorial(parseInt(display.value));
  } else if (action === 'percent') {
    display.value = display.value / 100;
  }
}

function toRadians(deg) {
  return deg * Math.PI / 180;
}

function factorial(n) {
  if (n < 0) return "Error";
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

// Dark Mode Toggle
toggleTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    toggleTheme.textContent = "☀️";
  } else {
    toggleTheme.textContent = "🌙";
  }
});

// Add History
function addHistory(entry) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = entry;
  span.addEventListener('click', () => {
    display.value = entry.split("=")[0].trim();
  });

  const delBtn = document.createElement('button');
  delBtn.textContent = "❌";
  delBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(delBtn);
  historyList.prepend(li);
}

// Clear All History
clearHistoryBtn.addEventListener('click', () => {
  historyList.innerHTML = "";
});

// ✅ Keyboard Support
document.addEventListener('keydown', (e) => {
  if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
    display.value += e.key;
  } else if (e.key === "Enter") {
    e.preventDefault();
    handleInput(null, 'equals');
  } else if (e.key === "Backspace") {
    handleInput(null, 'delete');
  } else if (e.key === "Escape") {
    handleInput(null, 'clear');
  }
});
