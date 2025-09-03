import type { Product } from "./Product";

export interface Order {
  id: number;
  cliente: string;
  tipo: string;
  estado: string;
  hora: Date;
  productos: Product[];
};