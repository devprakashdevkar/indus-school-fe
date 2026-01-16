import React from "react";
import "./Button.scss";

const Button = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  id = "",
  disabled = false,
}) => {
  return (
    <button
      id={id}
      className={`learning-pathway-button learning-pathway-button--${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;

