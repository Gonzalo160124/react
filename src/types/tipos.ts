export interface Asignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
  profesor: string;
}

export interface Estudiante {
  readonly id: string;
  nombreCompleto: string;
  email: string;
  curso: number;
}

export interface ColumnaTabla<T> {
  cabecera: string;
  clave: keyof T;
}

export interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivoSuspension: string;
}

export interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  mediaFinal: number;
}

export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;