import React from "react";

const Button = ({
  text,
  type = "button",
  onClick,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-2  bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;