interface Banco {
  cola: number[];
  contador: number;
}

let banco: Banco = {
  cola: [],
  contador: 0
};

function tomarTurno(): void {
  banco.contador++;
  banco.cola.push(banco.contador);

  const salida = document.getElementById("salida");
  if (salida)
    salida.textContent = `Turno ${banco.contador} asignado. Por favor espere a ser llamado.`;
}

function llamarCliente(): void {
  const salida = document.getElementById("salida");
  if (!salida) return;

  if (banco.cola.length === 0) {
    salida.textContent = "No hay clientes en cola.";
    return;
  }

  const turno = banco.cola.shift();
  salida.textContent = `Cliente con turno ${turno}, acérquese a la ventanilla.`;
}

function mostrarCola(): void {
  const salida = document.getElementById("salida");
  if (!salida) return;

  if (banco.cola.length === 0) {
    salida.textContent = "Cola vacía.";
  } else {
    salida.textContent = "Cola actual: " + banco.cola.map(t => `Turno ${t}`).join(", ");
  }
}

// Exponer funciones al HTML
(window as any).tomarTurno = tomarTurno;
(window as any).llamarCliente = llamarCliente;
(window as any).mostrarCola = mostrarCola;
