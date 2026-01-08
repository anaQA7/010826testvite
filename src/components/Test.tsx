import React from "react";

interface TestProps {
  children?: React.ReactNode;
  className?: string;
}

const Test: React.FC<TestProps> = ({ children, className = "" }) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

export default Test;
