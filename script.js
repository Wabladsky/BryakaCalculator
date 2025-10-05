let display = document.getElementById('display');
let current = "";

function appendDigit(digit) {
    if (current === "0") current = "";
    current += digit;
    display.value = current;
}

function appendOperator(op) {
    if (current === "") return;
    let lastChar = current[current.length - 1];
    if ("+-*/".includes(lastChar)) {
        current = current.slice(0, -1);
    }
    current += op;
    display.value = current;
}

function clearDisplay() {
    current = "";
    display.value = "0";
}

function calculate() {
    if (current === "") return;
    try {
        let result = eval(current);
        display.value = result;
        current = "";
    } catch (e) {
        display.value = "Ошибка";
        current = "";
    }
}