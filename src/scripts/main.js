import { ThemeHandler } from "./themeHandler.js";
import { MathParser } from "./mathParser.js";
import '../styles.css'
document.addEventListener('DOMContentLoaded', () => {
    const themeHandler = new ThemeHandler();
});

const display = document.querySelector('.display');
let expression = '';
let result = null;
let isErrorState = false;

const keys = document.querySelectorAll('.key');
keys.forEach(key => {
    key.addEventListener('click', () => {
        const keyValue = key.textContent;
        if (isErrorState && !['AC', '←'].includes(keyValue)) {
            return;
        }

        if (!isNaN(keyValue) || keyValue === '.') {
            handleNumber(keyValue);
        } else if (['+', '-', '×', '÷'].includes(keyValue)) {
            handleOperator(keyValue);
        } else if (keyValue === '=') {
            calculateResult();
        } else if (keyValue === '%') {
            handlePercent();
        } else if (keyValue === '±') {
            handleSignChange();
        } else if (keyValue === 'AC') {
            resetCalculator();
        } else if (keyValue === '←') {
            handleBackspace();
        }
    });
});

function handleNumber(value) {
    if (result !== null || isErrorState) {
        expression = value;
        result = null;
        isErrorState = false;
    } else {
        expression += value;
    }
    display.value = expression;
}

function handleOperator(op) {
    if (isErrorState || !expression) return;

    // Если строка пустая и оператор "-"
    if (!expression && op === '-') {
        expression = '-';
        display.value = expression;
        return;
    }

    // Если строка не пустая
    if (expression) {
        // Если последний символ - оператор
        if (['+', '-', '×', '÷'].includes(expression.slice(-1))) {
            // Заменяем последний оператор на новый
            expression = expression.slice(0, -1) + op;
        } else {
            // Добавляем новый оператор
            expression += op;
        }
        display.value = expression;
    }
}
// function handleOperator(op) {
//     if (isErrorState || !expression || !['+', '-', '×', '÷', '%'].includes(String(expression).slice(-1))) {
//         expression += op;
//         display.value = expression;
//     } else if (op !== String(expression).slice(-1)) {
//         expression = expression.slice(0, -1) + op;
//         display.value = expression;
//     }
// }

function handlePercent() {
    if (expression) {
        const num = parseFloat(expression);
        expression = (num / 100).toString();
        display.value = expression;
    }
}

function handleSignChange() {
    if (isErrorState || !expression) return;

    // Находим последний знак "+" или "-"
    const lastPlusIndex = expression.lastIndexOf('+');
    const lastMinusIndex = expression.lastIndexOf('-');
    const lastSignIndex = lastPlusIndex > lastMinusIndex ? lastPlusIndex : lastMinusIndex;

    if (lastSignIndex > -1) {
        // Меняем знак на противоположный
        const parts = expression.split('');
        parts[lastSignIndex] = parts[lastSignIndex] === '+' ? '-' : '+';
        expression = parts.join('');
    } else {
        // Добавляем "-" в начало выражения
        expression = '-' + expression;
    }
    display.value = expression;
}

function calculateResult() {
    try {
        const parser = new MathParser();
        const res = parser.parse(expression);
        expression = res.toString();
        display.value = expression;
        result = parseFloat(res);
        isErrorState = false;
    } catch(e) {
        display.value = 'ошибка';
        isErrorState = true;
        console.log(e);
    }
}

function resetCalculator() {
    expression = '';
    result = null;
    display.value = '';
    isErrorState = false;
}

function handleBackspace() {
    if (!expression && !isErrorState) return;
    if (isErrorState) {
        resetCalculator();
        return;
    }
    expression = expression.slice(0, -1);
    display.value = expression || '0';
}