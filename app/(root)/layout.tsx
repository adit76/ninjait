import React from "react";

interface MainLayoutProps {
  children: React.ReactNode;
}

const mainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div>
      mainLayout
      <h1>{children}</h1>
    </div>
  );
};

export default mainLayout;
