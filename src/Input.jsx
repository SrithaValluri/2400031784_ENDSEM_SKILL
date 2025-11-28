import React from "react";

const Input = ({ placeholder, value, onChange, width = "200px" }) => {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: "8px",
        width: width,
        borderRadius: "4px",
        border: "1px solid #ccc",
        margin: "5px",
      }}
    />
  );
};

export default Input;