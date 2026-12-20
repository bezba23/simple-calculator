// Простой калькулятор: складывает два введённых числа.
const inputA = document.getElementById("a");
const inputB = document.getElementById("b");
const result = document.getElementById("result");
const addButton = document.getElementById("add");

addButton.addEventListener("click", function () {
    const a = Number(inputA.value);
    const b = Number(inputB.value);
    const sum = a + b;
    result.textContent = "Результат: " + sum;
    console.log("Сумма:", sum);
});
