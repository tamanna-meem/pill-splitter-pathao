import React, { useEffect, useRef, useState } from "react";
import { type PillPart } from "../utils";

interface Props extends PillPart {
  onDrag: (id: string, nx: number, ny: number) => void;
  bringToFront: (id: string) => void;
}

const Pill: React.FC<Props> = ({
  id,
  x,
  y,
  width,
  height,
  color,
  borderRadius,
  onDrag,
  bringToFront,
}) => {
  const dragging = useRef(false);
  const offset = useRef({ x: 0, y: 0 });
  const [z, setZ] = useState(1);

  useEffect(() => {
    // keep z low by default; will be updated when brought to front
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    offset.current = { x: e.clientX - x, y: e.clientY - y };
    bringToFront(id);
    setZ(1000);
    e.stopPropagation();
  };

  const handleMouseUp = () => {
    if (dragging.current) {
      dragging.current = false;
      setZ(1);
    }
  };

  useEffect(() => {
    const onMove = (ev: MouseEvent) => {
      if (!dragging.current) return;
      const nx = ev.clientX - offset.current.x;
      const ny = ev.clientY - offset.current.y;
      onDrag(id, nx, ny);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [id, onDrag]);

  return (
    <div
      onMouseDown={handleMouseDown}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        background: color,
        borderRadius: borderRadius,
        border: "3px solid rgba(0,0,0,0.25)",
        boxSizing: "border-box",
        cursor: "grab",
        zIndex: z,
        userSelect: "none",
      }}
    />
  );
};

export default Pill;
