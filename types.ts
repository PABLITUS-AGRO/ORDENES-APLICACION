
export type Status = 'Emitida' | 'Despachada' | 'Aplicada' | 'Anulada';

export interface ProductPrice {
  id: string;
  nombreComercial: string;
  precio: number;
  droga: string;
}

export interface ProductPackaging {
  id: string;
  nombreComercial: string;
  principioActivo: string;
  unidad: string;
  envaseUnidades: number;
}

export interface ProductLineItem {
  id:string;
  productId: string; // Corresponde al id de ProductPackaging
  cantidadTotal: number;
  dosisPorHa: number;
  cantidadEnvases: number;
  costoTotal: number;
}

export interface Contratista {
  id: string;
  nombre: string;
  cuit: string;
  telefono: string;
  labores: string[];
}

export interface Lote {
  id: string;
  nombreCampo: string;
  nombreLote: string;
  superficie: number;
  propietario: string;
  latitud?: number;
  longitud?: number;
}

export interface Modification {
  id: string;
  timestamp: string;
  reason: string;
  changedBy: string;
}

export interface WorkOrder {
  id: string;
  numeroOrden: number;
  fechaEmision: string;
  fechaEstimada: string;
  fechaFinalizacion?: string;
  fechaAnulacion?: string;
  motivoAnulacion?: string;
  lote: string;
  propietario: string;
  superficie: number;
  contratista: string;
  cultivo: string;
  tipoAplicacion: string;
  observaciones?: string;
  imagenUrl?: string;
  productos: ProductLineItem[];
  status: Status;
  costoTotalOrden: number;
  modificaciones: Modification[];
}
