import React, { useState } from "react";
import "./App.css";

function Calculator() {

    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("");

    function calculate(operation) {

        let a = Number(num1);
        let b = Number(num2);

        if (num1 === "" || num2 === "") {
            setResult("Please enter both numbers");
            return;
        }

        switch (operation) {

            case "add":
                setResult(a + b);
                break;

            case "subtract":
                setResult(a - b);
                break;

            case "multiply":
                setResult(a * b);
                break;

            case "divide":
                if (b === 0) {
                    setResult("Cannot divide by zero");
                } else {
                    setResult(a / b);
                }
                break;
        }
    }

    return (
        <div className="calculator">

            <h2>My Calculator</h2>

            <input
                type="number"
                placeholder="Enter first number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
            />

            <input
                type="number"
                placeholder="Enter second number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
            />

            <div className="buttons">

                <button onClick={() => calculate("add")}>
                    Addition (+)
                </button>

                <button onClick={() => calculate("subtract")}>
                    Subtraction (-)
                </button>

                <button onClick={() => calculate("multiply")}>
                    Multiplication (*)
                </button>

                <button onClick={() => calculate("divide")}>
                    Division (/)
                </button>

            </div>

            <div className="output">
                <h3>Result: {result}</h3>
            </div>

        </div>
    );
}

export default Calculator;