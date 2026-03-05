const add = function(a, b){
    return a+b;
};

const subtract = function(a,b){
    return a-b;
};

const multiply = function(a,b){
    return a*b;
};

const divide = function(a, b){
    return a/b;
};

let numA;
let operator;
let numB;

const operate = function(numA, numB, op) {
    switch(op) {
        case "+":
            return add(Number(numA), Number(numB));
            break;
        case "-":
            return subtract(Number(numA), Number(numB));
            break;
        case "*":
            return multiply(Number(numA), Number(numB));
            break;
        case "/":
            return divide(Number(numA), Number(numB));
            break;
    }
}

const curDisplay = document.querySelector("#curDisplay");
const opDisplay = document.querySelector("#opDisplay");
const prevDisplay = document.querySelector("#prevDisplay");

const numButtons = document.querySelectorAll(".numButton");
const opButtons = document.querySelectorAll(".operatorButton");
const eqButton = document.querySelector("#equal");

const onNumClick = function(e){
    curDisplay.textContent = curDisplay.textContent + e.target.textContent;
};

numButtons.forEach((button)=>{button.addEventListener("click", onNumClick);});




const onOpClick = function(e){
    if (!(curDisplay.textContent === "")){

        if (prevDisplay.textContent === ""){
            operator = e.target.textContent;
            numA = curDisplay.textContent;
            prevDisplay.textContent = curDisplay.textContent;
            curDisplay.textContent = "";
            opDisplay.textContent = e.target.textContent;
        } else {
            numB = curDisplay.textContent;
            numA = operate(numA, numB, operator);
            operator = e.target.textContent;

            prevDisplay.textContent = numA.toString();
            opDisplay.textContent = e.target.textContent;
            curDisplay.textContent = "";

        }

    }
};
 
opButtons.forEach((button)=>{
    button.addEventListener("click", onOpClick);
}
)

const onEqClick = function(e){
    if ((curDisplay.textContent !== "") && (opDisplay.textContent !== "") && (prevDisplay.textContent !== "")){
        numB = curDisplay.textContent;
        curDisplay.textContent = operate(numA, numB, operator);
        opDisplay.textContent = "";
        prevDisplay.textContent = "";

    }
}
eqButton.addEventListener("click", onEqClick);

