import React from "react";

interface Props {
  mouseX: number;
  mouseY: number;
}

const SplitLines: React.FC<Props> = ({ mouseX, mouseY }) => {
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: mouseX,
          width: 2,
          height: "100vh",
          background: "rgba(220,38,38,0.95)",
          pointerEvents: "none",
          zIndex: 2000,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: mouseY,
          left: 0,
          height: 2,
          width: "100vw",
          background: "rgba(220,38,38,0.95)",
          pointerEvents: "none",
          zIndex: 2000,
        }}
      />
    </>
  );
};

export default SplitLines;
