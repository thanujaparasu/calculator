# Ex.No:06 JavaScript Calculator
## Date: 8-12-2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
# EXPERIMENT 6 – NEXUS CALCULATOR

## 1. AIM

To design and develop a functional and interactive calculator using HTML, CSS and JavaScript.

## 2. SOFTWARE REQUIREMENTS

- Visual Studio Code
- Google Chrome
- HTML5
- CSS3
- JavaScript

## 3. DESCRIPTION

NEXUS Calculator is a web-based calculator designed with a modern futuristic interface. It uses a matte-black background with electric-blue accents.

The calculator performs basic arithmetic operations through an interactive button interface.

## 4. FEATURES

- Addition
- Subtraction
- Multiplication
- Division
- Modulus (remainder)
- Decimal number operations
- Clear display function
- Delete last digit function
- Division-by-zero error handling
- Responsive user interface

## 5. PROGRAM

### A. HTML CODE – index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NEXUS | Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="calculator">

        <div class="top">
            <div class="logo">NEXUS<span>.</span></div>
            <p>PRECISION CALCULATOR</p>
        </div>

        <div class="display">
            <div id="previous"></div>
            <input type="text" id="result" value="0" readonly>
        </div>

        <div class="buttons">

            <button class="special" onclick="clearDisplay()">C</button>
            <button class="special" onclick="deleteNumber()">DEL</button>
            <button class="special" onclick="chooseOperator('%')">%</button>
            <button class="operator" onclick="chooseOperator('/')">÷</button>

            <button onclick="appendNumber('7')">7</button>
            <button onclick="appendNumber('8')">8</button>
            <button onclick="appendNumber('9')">9</button>
            <button class="operator" onclick="chooseOperator('*')">×</button>

            <button onclick="appendNumber('4')">4</button>
            <button onclick="appendNumber('5')">5</button>
            <button onclick="appendNumber('6')">6</button>
            <button class="operator" onclick="chooseOperator('-')">−</button>

            <button onclick="appendNumber('1')">1</button>
            <button onclick="appendNumber('2')">2</button>
            <button onclick="appendNumber('3')">3</button>
            <button class="operator" onclick="chooseOperator('+')">+</button>

            <button class="zero" onclick="appendNumber('0')">0</button>
            <button onclick="appendDecimal()">.</button>
            <button class="equals" onclick="calculate()">=</button>

        </div>

        <div class="footer">
            NEXUS SYSTEMS &nbsp; | &nbsp; VERSION 1.0
        </div>

    </div>

    <script src="script.js"></script>
</body>
</html>
```

### B. CSS CODE – style.css

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #0b0e13;
    font-family: Arial, sans-serif;
    color: #ffffff;
}

.calculator {
    width: 350px;
    padding: 25px;
    background: #171c25;
    border: 1px solid #293446;
    border-radius: 18px;
    box-shadow: 0 15px 50px #00000080;
}

.top {
    margin-bottom: 28px;
}

.logo {
    font-size: 28px;
    font-weight: bold;
    letter-spacing: 4px;
}

.logo span {
    color: #00aaff;
}

.top p {
    color: #77869b;
    font-size: 10px;
    letter-spacing: 3px;
    margin-top: 7px;
}

.display {
    background: #0d121a;
    padding: 18px;
    border-radius: 10px;
    text-align: right;
    margin-bottom: 20px;
    border: 1px solid #26364a;
}

#previous {
    height: 20px;
    color: #71849c;
    font-size: 14px;
}

#result {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    color: #00b7ff;
    font-size: 36px;
    text-align: right;
    font-weight: bold;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    height: 58px;
    border: 1px solid #303d50;
    border-radius: 9px;
    background: #222b38;
    color: white;
    font-size: 19px;
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    background: #34445a;
    border-color: #00aaff;
    transform: translateY(-2px);
}

.special {
    color: #00b7ff;
    background: #1a3041;
}

.operator {
    color: #00b7ff;
    background: #172b3c;
    font-weight: bold;
}

.equals {
    background: #008bd2;
    border-color: #008bd2;
    color: white;
    font-weight: bold;
}

.equals:hover {
    background: #00aaff;
}

.zero {
    grid-column: span 2;
}

.footer {
    text-align: center;
    color: #596a80;
    font-size: 9px;
    letter-spacing: 2px;
    margin-top: 25px;
}

@media (max-width: 400px) {
    .calculator {
        width: 92%;
        padding: 18px;
    }
}
```

### C. JAVASCRIPT CODE – script.js

```javascript
let firstNumber = "";
let operator = "";
let shouldReset = false;

const result = document.getElementById("result");
const previous = document.getElementById("previous");

function appendNumber(number) {
    if (result.value === "Error" || shouldReset) {
        result.value = number;
        shouldReset = false;
    } else {
        result.value = result.value === "0"
            ? number
            : result.value + number;
    }
}

function appendDecimal() {
    if (shouldReset || result.value === "Error") {
        result.value = "0";
        shouldReset = false;
    }

    if (!result.value.includes(".")) {
        result.value += ".";
    }
}

function chooseOperator(selectedOperator) {
    if (result.value === "Error") return;

    firstNumber = result.value;
    operator = selectedOperator;
    previous.textContent = firstNumber + " " + operator;
    shouldReset = true;
}

function calculate() {
    if (operator === "" || result.value === "Error") return;

    const secondNumber = Number(result.value);
    const first = Number(firstNumber);
    let answer;

    switch (operator) {
        case "+":
            answer = first + secondNumber;
            break;
        case "-":
            answer = first - secondNumber;
            break;
        case "*":
            answer = first * secondNumber;
            break;
        case "/":
            answer = secondNumber === 0 ? "Error" : first / secondNumber;
            break;
        case "%":
            answer = secondNumber === 0 ? "Error" : first % secondNumber;
            break;
    }

    previous.textContent = firstNumber + " " + operator + " " + secondNumber + " =";

    result.value = answer === "Error"
        ? "Error"
        : Number(answer.toFixed(8)).toString();

    operator = "";
    shouldReset = true;
}

function clearDisplay() {
    result.value = "0";
    previous.textContent = "";
    firstNumber = "";
    operator = "";
    shouldReset = false;
}

function deleteNumber() {
    if (result.value === "Error" || shouldReset) {
        result.value = "0";
        shouldReset = false;
        return;
    }

    result.value = result.value.length > 1
        ? result.value.slice(0, -1)
        : "0";
}
```

## 6. ALGORITHM

1. Start the program.
2. Create the calculator structure using HTML.
3. Apply styling and layout using CSS.
4. Initialize JavaScript variables.
5. Accept numerical input through calculator buttons.
6. Select the required arithmetic operator.
7. Accept the second numerical input.
8. Perform the selected arithmetic operation.
9. Display the calculated result.
10. Handle invalid division operations.
11. Stop the program.

## 7. SAMPLE OUTPUT

| Operation | Output |
|---|---:|
| 25 + 15 | 40 |
| 50 - 20 | 30 |
| 8 × 7 | 56 |
| 100 ÷ 4 | 25 |
| 17 % 5 | 2 |
| 10 ÷ 0 | Error |

## 8. RESULT

Thus, a functional and interactive NEXUS Calculator was successfully designed and developed using HTML, CSS and JavaScript.


## OUTPUT

<img width="1920" height="1080" alt="Screenshot (342)" src="https://github.com/user-attachments/assets/161d05ce-68c1-4fb9-a3f5-29bfd3005858" />
<img width="1920" height="1080" alt="Screenshot (343)" src="https://github.com/user-attachments/assets/62f91b8f-7621-4249-9061-29d33b74cc90" />
<img width="1920" height="1080" alt="Screenshot (344)" src="https://github.com/user-attachments/assets/59088b27-aaac-4059-b240-3693b39a6d32" />





## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.


