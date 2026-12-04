
// ==========================================
// JavaScript Assignment
// ==========================================


// Q1. Display even numbers from 1 to 100

console.log("Q1. Even Numbers from 1 to 100");

for (let i = 1; i <= 100; i++) {

    if (i % 2 === 0) {
        console.log(i);
    }

}


// ==========================================
// Q2. Calculator using switch inside function
// ==========================================

console.log("Q2. Calculator");

function calculate(n1, n2, operator) {

    switch (operator) {

        case '+':
            return n1 + n2;

        case '-':
            return n1 - n2;

        case '*':
            return n1 * n2;

        case '/':
            if (n2 === 0) {
                return "Cannot divide by zero";
            }
            return n1 / n2;

        default:
            return "Invalid operator";
    }

}

// Function calls

console.log("Addition:", calculate(10, 5, '+'));
console.log("Subtraction:", calculate(10, 5, '-'));
console.log("Multiplication:", calculate(10, 5, '*'));
console.log("Division:", calculate(10, 5, '/'));


// ==========================================
// Q3. Calculate tax using switch
// ==========================================

console.log("Q3. Salary Tax Calculation");

function findTax(salary) {

    let taxRate;

    switch (true) {

        case (salary > 0 && salary <= 500000):
            taxRate = 0;
            break;

        case (salary > 500000 && salary <= 1000000):
            taxRate = 10;
            break;

        case (salary > 1000000 && salary <= 1500000):
            taxRate = 20;
            break;

        case (salary > 1500000):
            taxRate = 30;
            break;

        default:
            return "Invalid salary";
    }

    let tax = salary * taxRate / 100;

    return tax;
}

// Function calls

console.log("Tax for 400000:", findTax(400000));
console.log("Tax for 800000:", findTax(800000));
console.log("Tax for 1200000:", findTax(1200000));
console.log("Tax for 2000000:", findTax(2000000));


// ==========================================
// Q4. Sum of products of corresponding digits
// ==========================================

console.log("Q4. Sum of Products of Digits");

function sumOfProducts(n1, n2) {

    n1 = Math.abs(n1);
    n2 = Math.abs(n2);

    let sum = 0;

    while (n1 > 0 || n2 > 0) {

        let digit1 = n1 % 10;
        let digit2 = n2 % 10;

        sum = sum + (digit1 * digit2);

        n1 = Math.floor(n1 / 10);
        n2 = Math.floor(n2 / 10);

    }

    return sum;
}

// Function calls

console.log("Result (6, 34):", sumOfProducts(6, 34));
console.log("Result (123, 456):", sumOfProducts(123, 456));
console.log("Result (12, 34):", sumOfProducts(12, 34));


// ==========================================
// End of Assignment
// ==========================================

