import { useState } from "react";
import CalculatorButton from "./components/CalculatorButton";

function App() {
  const [operation, setOperation] = useState("");
  const [lastIsOperand, setLastIsOperand] = useState(false);
  const [openParens, setOpenParens] = useState(0);
  const [result, setResult] = useState("");

  const isNumber = (char) => !isNaN(parseInt(char));

  function inputNumber(num) {
    if (operation.length >= 15) {
      alert("Max characters for input reached!!");
      return;
    }
    if (num === "0" && operation === "0") {
      return;
    }
    setOperation((prev) => prev + num);
    setLastIsOperand(false);
    setResult("");
  }

  function inputOperand(operand) {
    if (operation.length === 0) {
      return;
    }
    if (operation.length >= 15) {
      alert("Max characters for input reached!!");
      return;
    }
    if (lastIsOperand) {
      setOperation((prev) => prev.slice(0, -1) + operand);
      return;
    }
    setOperation((prev) => prev + operand);
    setLastIsOperand(true);
    setResult("");
  }

  function inputParenthesis() {
    if (operation.length >= 15) {
      alert("Max characters for input reached!!");
      return;
    }

    const lastChar = operation.at(-1) || "";
    // Add '(' if: start, after operand, or after '('
    if (!operation || lastIsOperand || lastChar === "(") {
      setOperation((prev) => prev + "(");
      setOpenParens((prev) => prev + 1);
      setLastIsOperand(false);
    } else if (openParens > 0 && (isNumber(lastChar) || lastChar === ")")) {
      // Add ')' only if there's an unmatched '(' and after a number or ')'
      setOperation((prev) => prev + ")");
      setOpenParens((prev) => prev - 1);
      setLastIsOperand(false); // ) can be followed by operand
    }
    setResult("");
  }

  function inputPoint() {
    if (operation.length >= 15) {
      alert("Max characters for input reached!!");
      return;
    }
    if (operation.length === 0 || lastIsOperand) {
      setOperation((prev) => prev + "0.");
      setLastIsOperand(false);
      setResult("");
      return;
    }
    const lastChar = operation.at(-1);
    if (lastChar === ".") {
      return;
    }
    // Prevent multiple '.' in the same number (scan backward)
    let i = operation.length - 1;
    while ((i >= 0 && isNumber(operation[i])) || operation[i] === ".") {
      if (operation[i] === ".") return;
      i--;
    }
    setOperation((prev) => prev + ".");
    setLastIsOperand(false);
    setResult("");
  }

  function inputPercent() {
    if (operation.length === 0 || lastIsOperand) {
      return; // Can't start with % or after operand
    }
    if (operation.length >= 15) {
      alert("Max characters for input reached!!");
      return;
    }
    inputOperand("%");
  }

  function toggleSign() {
    if (operation.length === 0) {
      return;
    }
    // Find the start of the last number
    let i = operation.length - 1;
    while (i >= 0 && (isNumber(operation[i]) || operation[i] === ".")) {
      i--;
    }
    const lastPart = operation.slice(i + 1);
    if (lastPart.startsWith("-")) {
      // Remove '-' if already negative
      setOperation((prev) => prev.slice(0, i + 1) + lastPart.slice(1));
    } else {
      // Add '-' to make negative
      setOperation((prev) => prev.slice(0, i + 1) + "-" + lastPart);
    }
    setResult("");
  }

  function evaluate() {
    if (operation.length === 0) {
      return;
    }
    try {
      // Replace symbols for JS eval, handle implicit mult (e.g., 2(3) -> 2*(3))
      let expr = operation
        .replace(/x/g, "*")
        .replace(/÷/g, "/")
        .replace(/(\d+)\(/g, "$1*(") // Implicit mult before (
        .replace(/\)(?=\d)/g, ")*"); // Implicit mult after )

      // Basic sanitization: only allow numbers, ops, parens
      if (!/^[\d+\-*/%().]+$/.test(expr)) {
        throw new Error("Invalid expression");
      }

      const evalResult = eval(expr); // Use with caution; fine for this app
      setResult(evalResult.toString());
      setOperation(evalResult.toString()); // Set operation to result for chaining
      setLastIsOperand(false);
      setOpenParens(0); // Reset parens count
    } catch (error) {
      setResult("Error");
    }
  }

  function clear() {
    setOperation("");
    setLastIsOperand(false);
    setOpenParens(0);
    setResult("");
  }

  return (
    <div className="container mx-auto">
      <div className="w-fit mx-auto ">
        <div className="border h-[108px] p-2 my-4">
          <p className="text-right text-[24px] font-semibold">
            {result || operation || "0"}{" "}
            {/* Show result if calculated, else operation */}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <CalculatorButton title={"C"} onClick={clear} />
          <CalculatorButton title={"( )"} onClick={inputParenthesis} />
          <CalculatorButton title={"%"} onClick={inputPercent} />
          <CalculatorButton title={"÷"} onClick={() => inputOperand("÷")} />
          <CalculatorButton title={7} onClick={() => inputNumber("7")} />
          <CalculatorButton title={8} onClick={() => inputNumber("8")} />
          <CalculatorButton title={9} onClick={() => inputNumber("9")} />
          <CalculatorButton title={"x"} onClick={() => inputOperand("x")} />
          <CalculatorButton title={4} onClick={() => inputNumber("4")} />
          <CalculatorButton title={5} onClick={() => inputNumber("5")} />
          <CalculatorButton title={6} onClick={() => inputNumber("6")} />
          <CalculatorButton title={"-"} onClick={() => inputOperand("-")} />
          <CalculatorButton title={1} onClick={() => inputNumber("1")} />
          <CalculatorButton title={2} onClick={() => inputNumber("2")} />
          <CalculatorButton title={3} onClick={() => inputNumber("3")} />
          <CalculatorButton title={"+"} onClick={() => inputOperand("+")} />
          <CalculatorButton title={"+/-"} onClick={toggleSign} />
          <CalculatorButton title={0} onClick={() => inputNumber("0")} />
          <CalculatorButton title={"."} onClick={inputPoint} />
          <CalculatorButton title={"="} onClick={evaluate} />
        </div>
      </div>
    </div>
  );
}

export default App;
