let currentOperandElement = document.getElementById('current-operand');
let previousOperandElement = document.getElementById('previous-operand');
let currentInput = '0';
let previousInput = '';

function updateDisplay() {
    currentOperandElement.innerText = currentInput;
    previousOperandElement.innerText = previousInput;
}

function appendCharacter(char) {
    if (currentInput === '0' && char !== '.') {
        currentInput = char;
    } else {
        currentInput += char;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    updateDisplay();
}

function deleteNumber() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function compute() {
    previousInput = currentInput + ' =';
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ expression: currentInput }),
    })
    .then(response => response.json())
    .then(data => {
        currentInput = String(data.result);
        updateDisplay();
    })
    .catch((error) => {
        console.error('Erreur:', error);
        currentInput = 'Erreur';
        updateDisplay();
    });
}
