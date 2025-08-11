export interface PillPart {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  borderRadius: string; // e.g. "20px 20px 20px 20px" or "20px 0 0 20px"
}

/** simple id generator */
let _id = 0;
export const genId = (prefix = "pill") => `${prefix}-${_id++}`;

export const randomColor = () => `hsl(${Math.floor(Math.random() * 360)} 70% 60%)`;

export const intersectsVertical = (p: PillPart, splitX: number) =>
  splitX > p.x && splitX < p.x + p.width;

export const intersectsHorizontal = (p: PillPart, splitY: number) =>
  splitY > p.y && splitY < p.y + p.height;
