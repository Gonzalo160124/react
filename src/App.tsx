import { DataTable } from "./components/DataTable";
import { calcularDiasEntre } from "./utils/fechas";
import type { Estudiante, ColumnaTabla } from "./types/tipos";

const estudiantes: Estudiante[] = [
  { id: "EST-001", nombreCompleto: "Carlos Pérez", email: "carlos@ejemplo.com", curso: 2 },
  { id: "EST-002", nombreCompleto: "Ana García", email: "ana@ejemplo.com", curso: 1 },
  { id: "EST-003", nombreCompleto: "Luis Martínez", email: "luis@ejemplo.com", curso: 3 },
];

const columnas: ColumnaTabla<Estudiante>[] = [
  { cabecera: "Nombre", clave: "nombreCompleto" },
  { cabecera: "Email", clave: "email" },
  { cabecera: "Curso", clave: "curso" },
];

const dias = calcularDiasEntre(new Date("2024-09-01"), new Date());

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sistema de Gestión Universitaria</h1>
      <p>Días desde inicio de curso: <strong>{dias}</strong></p>
      <h2>Estudiantes</h2>
      <DataTable datos={estudiantes} columnas={columnas} />
    </div>
  );
}

export default App;