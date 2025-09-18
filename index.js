var rs = require('readline-sync');

// ? how do i use regular expression instead of string value for 1st if statement below?
var operationCharactersPattern = /['+-/*']/;
var inputtedNumbers = [];


// NODE CALCULATOR PROGRAM CODE
var operationQuestion = rs.question('What operation would you like to preform? ');
nodeCal();



// Function Declarations/Expressions
// Primary Function
function nodeCal() {
    if (operationQuestion === '+' || operationQuestion === '-' || operationQuestion === '*' || operationQuestion === '/') {
        question2();
        question3();

        if (operationQuestion === '+') {
            console.log(add(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else if (operationQuestion === '-') {
            console.log(sub(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else if (operationQuestion === '*') {
            console.log(mult(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else {
            console.log(div(inputtedNumbers[0], inputtedNumbers[1]));
        }
    }
    else {
        console.log('That is not a valid operation');
        process.exit(0);
    }
}

// Question Function Modules 
function question2() {
    var question2 = rs.question('Please enter the first number ');
    if (!isNaN(question2)) {
        inputtedNumbers.push(question2);
        question3();
    }
}

function question3() {
    var question3 = rs.question('Please enter the second number ');
    if (!isNaN(question3)) {
        inputtedNumbers.push(question3);

        if (operationQuestion === '+') {
            console.log(add(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else if (operationQuestion === '-') {
            console.log(sub(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else if (operationQuestion === '*') {
            console.log(mult(inputtedNumbers[0], inputtedNumbers[1]));
        }
        else {
            console.log(div(inputtedNumbers[0], inputtedNumbers[1]));
        }
    }
}

// Final Evaluation Functions
function add(val1, val2) {
    return parseInt(val1) + parseInt(val2);
}
function sub(val1, val2) {
    return val1 - val2;
}   
function mult(val1, val2) {
    return val1 * val2;
}
function div(val1, val2) {
    return val1 / val2;
}