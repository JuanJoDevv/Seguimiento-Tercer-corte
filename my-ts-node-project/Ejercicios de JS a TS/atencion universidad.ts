// -----------------------------
// Tipos
// -----------------------------
type TipoAtencion = "llamada" | "asesoria";
type SubtipoAsesoria = "estudiante" | "directivo" | "";

interface Atencion {
  cedula: string;
  tipo: TipoAtencion;
  subtipo: SubtipoAsesoria;
}

// -----------------------------
// Datos
// -----------------------------
let atenciones: Atencion[] = [];

// -----------------------------
// Funciones principales
// -----------------------------

function registrar(
  cedula: string,
  tipo: TipoAtencion,
  subtipo: SubtipoAsesoria = ""
): void {
  atenciones.push({ cedula, tipo, subtipo });
}

function transferir(): void {
  atenciones = atenciones.map(a =>
    a.tipo === "asesoria"
      ? { ...a, tipo: "llamada" }
      : a
  );
}

function estadisticas(): string {
  let llamadas = 0;
  let est = 0;
  let dir = 0;

  atenciones.forEach(a => {
    if (a.tipo === "llamada") {
      llamadas++;
    }
    if (a.tipo === "asesoria" && a.subtipo === "estudiante") {
      est++;
    }
    if (a.tipo === "asesoria" && a.subtipo === "directivo") {
      dir++;
    }
  });

  return `
Estadísticas:
- Total de atenciones: ${atenciones.length}
- Llamadas: ${llamadas}
- Asesorías Estudiantes: ${est}
- Asesorías Directivos: ${dir}
`;
}

export function simulacionUniversidad(): void {
  const salida = document.getElementById("salida");
  let continuar = true;

  while (continuar) {
    const cedula = prompt("Cédula:") || "";
    const tipo = prompt("Tipo (llamada/asesoria):") as TipoAtencion;

    let subtipo: SubtipoAsesoria = "";

    if (tipo === "asesoria") {
      subtipo = prompt("Subtipo (estudiante/directivo):") as SubtipoAsesoria;
    }

    registrar(cedula, tipo, subtipo);

    if (tipo === "asesoria" && confirm("¿Transferir asesoría a llamada?")) {
      transferir();
    }

    continuar = confirm("¿Registrar otra atención?");
  }

  if (salida) salida.textContent = estadisticas();
}
