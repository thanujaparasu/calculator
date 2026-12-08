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