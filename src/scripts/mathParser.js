export class MathParser {
    constructor() {
        this.operators = {
            '×': { precedence: 2, fn: (a, b) => a * b },
            '÷': { precedence: 2, fn: (a, b) => b === 0 ? 'ошибка' : a / b },
            '+': { precedence: 1, fn: (a, b) => a + b },
            '-': { precedence: 1, fn: (a, b) => a - b }
        };
    }

    parse(expression) {
        try {
            expression = expression.trim();
            
            if ('+-×÷%'.includes(expression[expression.length - 1])) {
                throw new Error('Ошибка: знак операции в конце выражения');
            }

            const tokens = this.tokenize(expression);
            
            const postfix = this.toPostfix(tokens);
            
            const result = this.calculate(postfix);
            
            return isNaN(result) ? 'ошибка' : result;
        } catch (error) {
            return 'ошибка';
        }
    }

    tokenize(expression) {
        const tokens = [];
        let currentNumber = '';
        
        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];
            
            if (!isNaN(char) || char === '.') {
                currentNumber += char;
            } else if (this.operators[char]) {
                if (currentNumber) {
                    tokens.push(parseFloat(currentNumber));
                    currentNumber = '';
                }
                tokens.push(char);
            }
        }
        
        if (currentNumber) {
            tokens.push(parseFloat(currentNumber));
        }
        
        return tokens;
    }

    toPostfix(tokens) {
        const output = [];
        const operators = [];
        
        for (const token of tokens) {
            if (typeof token === 'number') {
                output.push(token);
            } else {
                while (operators.length > 0 &&
                       operators[operators.length - 1] !== '(' &&
                       this.operators[operators[operators.length - 1]].precedence >=
                       this.operators[token].precedence) {
                    output.push(operators.pop());
                }
                operators.push(token);
            }
        }
        
        while (operators.length > 0) {
            output.push(operators.pop());
        }
        
        return output;
    }

    calculate(postfix) {
        const stack = [];
        
        for (const token of postfix) {
            if (typeof token === 'number') {
                stack.push(token);
            } else {
                const b = stack.pop();
                const a = stack.pop();
                
                if (a === undefined || b === undefined) {
                    throw new Error('Ошибка: некорректное выражение');
                }
                
                const result = this.operators[token].fn(a, b);
                if (result === 'ошибка') {
                    throw new Error('Ошибка вычисления');
                }
                stack.push(result);
            }
        }
        
        return stack[0];
    }
}