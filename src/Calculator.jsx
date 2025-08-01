import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const buttons = [
    "AC", "/", "*", "←",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", 
  ];

  const handleClick = (value) => {
    if (value === "AC") {
      setInput("");
    } else if (value === "←") {
      setInput(input.slice(0, -1));
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white rounded-xl shadow-xl p-6 w-80">
        <div className="text-right text-2xl font-mono bg-gray-200 rounded p-4 mb-4 min-h-[60px]">
          {input || "0"}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className="p-4 text-xl font-semibold rounded-lg bg-blue-200 hover:bg-blue-300 transition"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;