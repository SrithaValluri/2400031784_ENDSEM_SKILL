import React from "react";

const Card = ({ title, children, bg = "#f2f2f2" }) => {
  return (
    <div
      style={{
        backgroundColor: bg,
        padding: "20px",
        borderRadius: "10px",
        margin: "10px 0",
        boxShadow: "0 0 5px rgba(0,0,0,0.2)",
      }}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
};

export default Card;