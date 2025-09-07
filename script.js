const display = document.getElementById('result');
const btnContainer = document.querySelector('.btn');

btnContainer.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON' && !e.target.classList.contains('btn-operator')) {
    // prefer textContent if no data-key
    const key = e.target.textContent;
    display.value += key; // append instead of replace
  }
});

document.querySelector('#clear').addEventListener('click', () => {
  display.value = '';
});

document.querySelector('#backspace').addEventListener('click', () => {
  display.value = display.value.slice(0, -1);
});

document.querySelector('.btn-operator[data-key="equals"]').addEventListener('click', () => {    
    try {   
        const expr = display.value
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');
        display.value = eval(expr);
    } catch {
        display.value = 'Error';
    }
});

