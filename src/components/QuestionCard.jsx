import React, { useState, useEffect } from "react";
import { Option } from "./styles";

export default function QuestionCard({ question, disabled, onSelect }) {
  const [selected, setSelected] = useState("");

  useEffect(() => {
    setSelected("");
  }, [question]);

  useEffect(() => {
    onSelect(selected);
  }, [selected, onSelect]);

  return (
    <div>
      {question.type === "multiple-choice" &&
        question.options.map((opt, i) => (
          <Option
            key={i}
            selected={selected === opt}
            onClick={() => !disabled && setSelected(opt)}
          >
            <input type="radio" name="mcq" value={opt} readOnly />
            <span>{opt}</span>
          </Option>
        ))}

      {question.type === "true-false" &&
        ["true", "false"].map((tf) => (
          <Option
            key={tf}
            selected={selected === tf}
            onClick={() => !disabled && setSelected(tf)}
          >
            <input type="radio" name="tf" value={tf} readOnly />
            <span style={{ textTransform: "capitalize" }}>{tf}</span>
          </Option>
        ))}

      {question.type === "text-input" && (
        <div style={{ marginTop: 8 }}>
          <input
            type="text"
            placeholder="Type your answer..."
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: 10,
              border: "1px solid #e2e8f0",
              fontSize: 16,
              outline: "none",
              boxSizing: "border-box",
            }}
            disabled={disabled}
          />
        </div>
      )}
    </div>
  );
}
