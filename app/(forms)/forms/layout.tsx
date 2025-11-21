import React from "react";

const formLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <h1>Form Page</h1>
      {children}
    </div>
  );
};

export default formLayout;
