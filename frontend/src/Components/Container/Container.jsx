import React from "react";

function Container({ children, className = "" }) {
  return (
    <div className={`w-full px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}

export default Container;
