let display = document.getElementById('result');
let currentInput = '0';
let shouldReset = false;

function append(val) {
    if (shouldReset) {
        currentInput = '';
        shouldReset = false;
    }
    if (currentInput === '0' && val !== '.') {
        currentInput = val;
    } else {
        currentInput += val;
    }
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    updateDisplay();
}

function backspace() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with *, − with -
        let expression = currentInput.replace(/×/g, '*').replace(/−/g, '-');
        let result = eval(expression);
        
        if (!isFinite(result)) throw "Error";
        
        currentInput = result % 1 === 0 ? result.toString() : result.toFixed(4).replace(/\.?0+$/, '');
        shouldReset = true;
    } catch {
        currentInput = 'Error';
        shouldReset = true;
    }
    updateDisplay();
}

function updateDisplay() {
    display.value = currentInput;
}

// Dark Mode Toggle
document.getElementById('themeSwitch').addEventListener('change', function() {
    document.body.classList.toggle('dark', this.checked);
});

// Initialize
updateDisplay();