const display = document.getElementById("display");
const displayCalculos = document.getElementById("display-calculos");
const buttons = document.querySelectorAll("button");
reiniciarCalculoPrevio = false;
borrarCalculoPrevio = false;

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;
        
        if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        } else {
            display.value += value;
        }
    });
});

// Soporte de teclado
window.addEventListener("keydown", (event) => {
    const key = event.key;
    const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "."];
    const operations = ["+", "-", "*", "/", "%", "Enter", "=", "C", "Delete", "Backspace"];
    const allowedKeys = [...numbers, ...operations];
    
    if (allowedKeys.includes(key)) {
        event.preventDefault();
        
        if (reiniciarCalculoPrevio) {
            displayCalculos.value = (numbers.includes(key)) ? "" : display.value;
            display.value = "";
            reiniciarCalculoPrevio = false;
        }

        if (borrarCalculoPrevio) {
            displayCalculos.value = "";
            display.value = "";
            borrarCalculoPrevio = false;
        }
        
        displayCalculos.value += (key === "Enter" || key === "=") ? "=" : key;
        
        if (key === "Enter" || key === "=") {
            try {
                display.value = eval(display.value);
                reiniciarCalculoPrevio = true;
            } catch {
                display.value = "Error";
            }
        } else if (key === "%") {
            display.value += "/100";
        } else if (key === "Backspace") {
            display.value = display.value.slice(0, -1);
        } else if (key === "Delete") {
            displayCalculos.value = "";
            display.value = "";
        } else {
            display.value += key;
        }
    }
});