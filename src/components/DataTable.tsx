import { useState } from "react";
import type { ColumnaTabla } from "../types/tipos";

interface DataTableProps<T> {
  datos: T[];
  columnas: ColumnaTabla<T>[];
}

export function DataTable<T extends { id: string }>({ datos, columnas }: DataTableProps<T>) {
  const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);

  return (
    <div>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            {columnas.map((col) => (
              <th key={String(col.clave)}>{col.cabecera}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila) => (
            <tr key={fila.id}>
              {columnas.map((col) => (
                <td key={String(col.clave)}>{String(fila[col.clave])}</td>
              ))}
              <td>
                <button onClick={() => setFilaEditando({ ...fila })}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filaEditando && (
        <div>
          <h3>Editando fila</h3>
          <pre>{JSON.stringify(filaEditando, null, 2)}</pre>
          <button onClick={() => setFilaEditando(null)}>Cerrar</button>
        </div>
      )}
    </div>
  );
}