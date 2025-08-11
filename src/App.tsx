import React, { useRef, useState } from "react";
import Pill from "./components/Pill";
import SplitLines from "./components/SplitLines";
import type { PillPart } from "./utils";
import {
  genId,
  randomColor,
  intersectsHorizontal,
  intersectsVertical,
} from "./utils";
import "./index.css";

const MIN_PILL = 40;
const MIN_PART = 20;

function createCornerRadius(
  top: boolean,
  right: boolean,
  bottom: boolean,
  left: boolean
) {
  const tl = top && left ? "20px" : "0";
  const tr = top && right ? "20px" : "0";
  const br = bottom && right ? "20px" : "0";
  const bl = bottom && left ? "20px" : "0";
  return `${tl} ${tr} ${br} ${bl}`;
}

export default function App() {
  const [pills, setPills] = useState<PillPart[]>([]);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const drawing = useRef(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [preview, setPreview] = useState<null | {
    x: number;
    y: number;
    w: number;
    h: number;
  }>(null);
  const bringToFront = (id: string) => {
    setPills((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.push(item);
      return copy;
    });
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    setMouseX(e.clientX);
    setMouseY(e.clientY);

    if (drawing.current) {
      const sx = dragStart.current.x;
      const sy = dragStart.current.y;
      const x = Math.min(sx, e.clientX);
      const y = Math.min(sy, e.clientY);
      const w = Math.abs(e.clientX - sx);
      const h = Math.abs(e.clientY - sy);
      setPreview({ x, y, w, h });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {

    const clickedOnPill = pills.some(
      (p) =>
        e.clientX >= p.x &&
        e.clientX <= p.x + p.width &&
        e.clientY >= p.y &&
        e.clientY <= p.y + p.height
    );
    if (!clickedOnPill) {
      drawing.current = true;
      dragStart.current = { x: e.clientX, y: e.clientY };
      setPreview({ x: e.clientX, y: e.clientY, w: 0, h: 0 });
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleMouseUp = (e: React.MouseEvent) => {
    if (drawing.current && preview) {
      const w = Math.max(MIN_PILL, preview.w);
      const h = Math.max(MIN_PILL, preview.h);
      const newPill: PillPart = {
        id: genId(),
        x: preview.x,
        y: preview.y,
        width: w,
        height: h,
        color: randomColor(),
        borderRadius: createCornerRadius(true, true, true, true),
      };
      setPills((p) => [...p, newPill]);
    }
    drawing.current = false;
    setPreview(null);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleClick = (e: React.MouseEvent) => {
    if (drawing.current || preview) return;

    setPills((prev) => {
      const out: PillPart[] = [];

      for (const pill of prev) {
        const vert = intersectsVertical(pill, mouseX);
        const hori = intersectsHorizontal(pill, mouseY);

        if (!vert && !hori) {
          out.push(pill);
          continue;
        }

       
        if (vert && hori) {
          const leftW = mouseX - pill.x;
          const rightW = pill.width - leftW;
          const topH = mouseY - pill.y;
          const bottomH = pill.height - topH;
          const verticalAllowed = leftW >= MIN_PART && rightW >= MIN_PART;
          const horizontalAllowed = topH >= MIN_PART && bottomH >= MIN_PART;

          if (verticalAllowed && horizontalAllowed) {
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y,
              width: leftW,
              height: topH,
              borderRadius: createCornerRadius(true, false, false, true),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x + leftW,
              y: pill.y,
              width: rightW,
              height: topH,
              borderRadius: createCornerRadius(true, true, false, false),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y + topH,
              width: leftW,
              height: bottomH,
              borderRadius: createCornerRadius(false, false, true, true),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x + leftW,
              y: pill.y + topH,
              width: rightW,
              height: bottomH,
              borderRadius: createCornerRadius(false, true, true, false),
            });
            continue;
          }
          if (verticalAllowed) {
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y,
              width: leftW,
              height: pill.height,
              borderRadius: createCornerRadius(true, false, true, true),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x + leftW,
              y: pill.y,
              width: rightW,
              height: pill.height,
              borderRadius: createCornerRadius(true, true, true, false),
            });
            continue;
          }
          if (horizontalAllowed) {
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y,
              width: pill.width,
              height: topH,
              borderRadius: createCornerRadius(true, true, false, false),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y + topH,
              width: pill.width,
              height: bottomH,
              borderRadius: createCornerRadius(false, true, true, false),
            });
            continue;
          }
          out.push(pill);
          continue;
        }
        if (vert) {
          const leftW = mouseX - pill.x;
          const rightW = pill.width - leftW;
          if (leftW >= MIN_PART && rightW >= MIN_PART) {
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y,
              width: leftW,
              height: pill.height,
              borderRadius: createCornerRadius(true, false, true, true),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x + leftW,
              y: pill.y,
              width: rightW,
              height: pill.height,
              borderRadius: createCornerRadius(true, true, true, false),
            });
            continue;
          } else {
            out.push(pill);
            continue;
          }
        }
        if (hori) {
          const topH = mouseY - pill.y;
          const bottomH = pill.height - topH;
          if (topH >= MIN_PART && bottomH >= MIN_PART) {
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y,
              width: pill.width,
              height: topH,
              borderRadius: createCornerRadius(true, true, false, false),
            });
            out.push({
              ...pill,
              id: genId(),
              x: pill.x,
              y: pill.y + topH,
              width: pill.width,
              height: bottomH,
              borderRadius: createCornerRadius(false, true, true, false),
            });
            continue;
          } else {
            out.push(pill);
            continue;
          }
        }
        out.push(pill);
      }
      return out;
    });
  };

  const handlePartDrag = (id: string, nx: number, ny: number) => {
    setPills((prev) => prev.map((p) => (p.id === id ? { ...p, x: nx, y: ny } : p)));
  };

  return (
    <div
      className="w-screen h-screen relative bg-white"
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onClick={handleClick}
    >
      {pills.map((p) => (
        <Pill
          key={p.id}
          {...p}
          onDrag={handlePartDrag}
          bringToFront={bringToFront}
        />
      ))}
      {preview && (
        <div
          style={{
            position: "absolute",
            left: preview.x,
            top: preview.y,
            width: preview.w,
            height: preview.h,
            border: "2px dashed rgba(0,0,0,0.4)",
            borderRadius: 8,
            pointerEvents: "none",
            boxSizing: "border-box",
            zIndex: 1500,
            background: "rgba(0,0,0,0.03)",
          }}
        />
      )}
      <SplitLines mouseX={mouseX} mouseY={mouseY} />
    </div>
  );
}
