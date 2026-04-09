import React from "react";

const Button = ({
  type = "button",
  className,
  children,
  onClick,
  ...props
}) => {
  return (
    <button className={className} type={type} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;
