const display = document.getElementById("display");


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}


function divide(a, b) {

    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}


function modulus(a, b) {

    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a % b;
}


function appendValue(value) {
    display.value += value;
}


function clearDisplay() {
    display.value = "";
}


function removeLast() {
    display.value = display.value.slice(0, -1);
}



function calculateResult() {

    try {

        let expression = display.value;

      
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid Expression");
        }

        
        
        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!isFinite(result)) {
            throw new Error("Math Error");
        }

        display.value = result;

    } catch (error) {

        alert(error.message);
        display.value = "";
    }
}




document.addEventListener("keydown", function (event) {

    const allowedKeys = [
        "0","1","2","3","4",
        "5","6","7","8","9",
        "+","-","*","/","%",
        ".","(",")",
        "Backspace",
        "Enter",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (!allowedKeys.includes(event.key)) {

        event.preventDefault();
        alert("Only numbers and calculator operators are allowed!");
        return;
    }

    
    if (event.key === "Enter") {

        event.preventDefault();
        calculateResult();
        return;
    }


    if (event.key === "Backspace") {
        return;
    }

    
    if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {
        return;
    }

  
    event.preventDefault();
    display.value += event.key;
});