// Get the display and all buttons
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.id === 'clear') {
            currentInput = '';
            display.textContent = '';
        } else if (button.id === 'backspace') {
            currentInput = currentInput.slice(0, -1);
            display.textContent = currentInput;
        } else if (button.id === 'equal') {
            try {
                currentInput = eval(currentInput).toString();
                display.textContent = currentInput;
            } catch (e) {
                display.textContent = 'Error';
                currentInput = '';
            }
        } else {
            // For operators, convert symbols to JS equivalents
            if (value === '×') {
                currentInput += '*';
            } else if (value === '÷') {
                currentInput += '/';
            } else {
                currentInput += value;
            }
            display.textContent = currentInput;
        }
    });
});

// Theme toggler logic (outside button loop)
const themeToggler = document.querySelector('.theme-toggler');
const calculator = document.querySelector('.calculator');

const togglerIcon = document.querySelector('.toggler-icon');

function updateTogglerIcon() {
    if (calculator.classList.contains('dark')) {
        togglerIcon.style.color = '#fff'; // white icon for dark theme
        togglerIcon.textContent = '☀️'; // sun icon for light mode
    } else {
        togglerIcon.style.color = '#333'; // dark icon for light theme
        togglerIcon.textContent = '🌙'; // moon icon for dark mode
    }
}
updateTogglerIcon();

themeToggler.addEventListener('click', () => {
    calculator.classList.toggle('dark');
    themeToggler.classList.toggle('active');
    updateTogglerIcon();
});