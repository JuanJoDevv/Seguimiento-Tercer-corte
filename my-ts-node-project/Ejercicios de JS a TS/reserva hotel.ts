interface Reserva {
  nombre: string;
  pais: string;
  tipo: "individual" | "doble" | "familiar";
  fumador: "sí" | "no";
  personas: number;
  mascota: "sí" | "no";
}

let reservas: Reserva[] = [];

function reservar(
  nombre: string,
  pais: string,
  tipo: "individual" | "doble" | "familiar",
  fumador: "sí" | "no",
  personas: number,
  mascota: "sí" | "no"
): string {

  let capacidad = tipo === "individual" ? 2 : tipo === "doble" ? 4 : 6;

  if (personas > capacidad) {
    return "Error: excede la capacidad de la habitación.";
  }

  if (mascota === "sí" && tipo !== "familiar") {
    return "Error: solo se aceptan mascotas en habitaciones familiares.";
  }

  const nuevaReserva: Reserva = {
    nombre,
    pais,
    tipo,
    fumador,
    personas,
    mascota
  };

  reservas.push(nuevaReserva);
  return "Reserva registrada con éxito.";
}

function contarReservas(): number {
  return reservas.length;
}

function verReservas(): string {
  if (reservas.length === 0) {
    return "No hay reservas registradas.";
  }

  return reservas
    .map(r =>
      `${r.nombre} (${r.pais}) → Habitación: ${r.tipo}, Fumador: ${r.fumador}, Personas: ${r.personas}, Mascota: ${r.mascota}`
    )
    .join("\n");
}

function simulacionHotel(): void {
  const salida = document.getElementById("salida")!;

  let continuar = true;

  while (continuar) {
    const nombre = prompt("Nombre:") || "";
    const pais = prompt("País:") || "";
    const tipo = prompt("Tipo (individual/doble/familiar):") as
      | "individual"
      | "doble"
      | "familiar";
    const fumador = prompt("Fumador (sí/no):") as "sí" | "no";
    const personas = parseInt(prompt("Número de personas:") || "0");
    const mascota = prompt("Mascota (sí/no):") as "sí" | "no";

    alert(reservar(nombre, pais, tipo, fumador, personas, mascota));

    continuar = confirm("¿Registrar otra reserva?");
  }

  salida.textContent = `Total reservas: ${contarReservas()}\n\n${verReservas()}`;
}
