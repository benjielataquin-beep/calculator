let display = document.getElementById("display");

function isOperator(ch) {
    return ['+', '-', '*', '/', '%'].includes(ch);
}

function selectValue(val) {
    if (display.value === "Error" || display.value === "Infinity") {
        display.value = "";
    }

    const lastChar = display.value.slice(-1);

    if (display.value === "" && isOperator(val) && val !== '-') {
        return;
    }

    if (isOperator(val) && isOperator(lastChar)) {
        display.value = display.value.slice(0, -1) + val;
        return;
    }

    display.value += val;
}

function clearAll() {
    display.value = "";
}

function del() {
    if (display.value === "Error" || display.value === "Infinity") {
        display.value = "";
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    try {
        let expr = display.value.replace(/%/g, "/100");
        let result = eval(expr);

        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function (e) {
    const key = e.key;

    if (key >= '0' && key <= '9') {
        selectValue(key);
    } else if (key === '.') {
        selectValue('.');
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        selectValue(key);
    } else if (key === '%') {
        selectValue('%');
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        e.preventDefault();
        del();
    } else if (key === 'Escape') {
        clearAll();
    }
});
