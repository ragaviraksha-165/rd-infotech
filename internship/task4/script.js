let display = document.getElementById('display');
let buttons = document.querySelectorAll('.btn');
let currentInput = '';
let resultDisplayed = false;

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let value = button.getAttribute('data-value');

    if (button.id === 'clear') {
      currentInput = '';
      display.innerText = '0';
      resultDisplayed = false;
    }
    else if (button.id === 'delete') {
      currentInput = currentInput.slice(0, -1);
      display.innerText = currentInput || '0';
    }
    else if (button.id === 'equals') {
      try {
        currentInput = eval(currentInput.replace(/÷/g, '/').replace(/×/g, '*')).toString();
        display.innerText = currentInput;
        resultDisplayed = true;
      } catch {
        display.innerText = 'Error';
        currentInput = '';
      }
    }
    else if (value === '%') {
      if (currentInput) {
        currentInput = (parseFloat(currentInput) / 100).toString();
        display.innerText = currentInput;
      }
    }
    else {
      if (resultDisplayed && !isNaN(value)) {
        currentInput = value;
        resultDisplayed = false;
      } else {
        currentInput += value;
      }
      display.innerText = currentInput;
    }
  });
});
