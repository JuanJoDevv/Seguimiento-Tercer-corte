interface Cuenta {
  cedula: string;
  pin: string;
  saldo: number;
}

let cuentas: Cuenta[] = [
  { cedula: "123", pin: "1111", saldo: 500000 },
  { cedula: "456", pin: "2222", saldo: 300000 }
];

let usuarioActual: Cuenta | null = null;


// LOGIN ----------------------------------------------------

function login(): boolean {
  if (usuarioActual) return true;

  const cedula: string | null = prompt("Ingrese su cédula:");
  const pin: string | null = prompt("Ingrese su PIN:");

  if (!cedula || !pin) {
    alert("Debe ingresar cédula y PIN.");
    return false;
  }

  for (let i = 0; i < cuentas.length; i++) {
    if (cuentas[i].cedula === cedula && cuentas[i].pin === pin) {
      usuarioActual = cuentas[i];
      alert(`Bienvenido ${cedula}`);
      return true;
    }
  }

  alert("Cédula o PIN incorrecto.");
  return false;
}


// RETIRAR DINERO ----------------------------------------------------

function retirarDinero(): void {
  if (!login()) return;

  const valorPrompt = prompt("Monto a retirar (múltiplos de 50,000):");
  const monto: number = parseInt(valorPrompt ?? "0");

  const salida = document.getElementById("salida") as HTMLElement | null;
  if (!salida) return;

  if (isNaN(monto)) {
    salida.textContent = "Debe ingresar un número válido.";
    return;
  }

  if (monto % 50000 !== 0) {
    salida.textContent = "El monto debe ser múltiplo de 50,000.";
    return;
  }

  if (usuarioActual && usuarioActual.saldo >= monto) {
    usuarioActual.saldo -= monto;
    salida.textContent = `Retiro exitoso de $${monto}.\nSaldo actual: $${usuarioActual.saldo}`;
  } else {
    salida.textContent = "Fondos insuficientes.";
  }
}


// DEPOSITAR DINERO ----------------------------------------------------

function depositarDinero(): void {
  if (!login()) return;

  const valorPrompt = prompt("Monto a depositar:");
  const monto: number = parseInt(valorPrompt ?? "0");

  const salida = document.getElementById("salida") as HTMLElement | null;
  if (!salida) return;

  if (isNaN(monto)) {
    salida.textContent = "Debe ingresar un número válido.";
    return;
  }

  if (usuarioActual) {
    usuarioActual.saldo += monto;
    salida.textContent =
      `Depósito exitoso de $${monto}.\nSaldo actual: $${usuarioActual.saldo}`;
  }
}


// TRANSFERIR DINERO ----------------------------------------------------

function transferirDinero(): void {
  if (!login()) return;

  const destinoCedula: string | null = prompt("Cédula de destino:");
  const valorPrompt = prompt("Monto a transferir:");
  const monto: number = parseInt(valorPrompt ?? "0");

  const salida = document.getElementById("salida") as HTMLElement | null;
  if (!salida) return;

  if (!destinoCedula) {
    salida.textContent = "Debe ingresar una cédula válida.";
    return;
  }

  if (isNaN(monto)) {
    salida.textContent = "Debe ingresar un número válido.";
    return;
  }

  let destino: Cuenta | null = null;

  for (let i = 0; i < cuentas.length; i++) {
    if (cuentas[i].cedula === destinoCedula) {
      destino = cuentas[i];
      break;
    }
  }

  if (!destino) {
    salida.textContent = "Cuenta de destino no encontrada.";
    return;
  }

  if (usuarioActual && usuarioActual.saldo < monto) {
    salida.textContent = "Fondos insuficientes.";
    return;
  }

  if (usuarioActual) {
    usuarioActual.saldo -= monto;
    destino.saldo += monto;
  }

  salida.textContent = 
    `Transferencia de $${monto} realizada a ${destinoCedula}.\nSaldo actual: $${usuarioActual?.saldo}`;
}


// CONSULTAR SALDO ----------------------------------------------------

function consultarSaldo(): void {
  if (!login()) return;

  const salida = document.getElementById("salida") as HTMLElement | null;
  if (!salida) return;

  if (usuarioActual) {
    salida.textContent = `Saldo actual: $${usuarioActual.saldo}`;
  }
}


// VER CUENTAS ----------------------------------------------------

function verCuentas(): void {
  const salida = document.getElementById("salida") as HTMLElement | null;
  if (!salida) return;

  let resumen = "Resumen de cuentas:\n";

  for (let i = 0; i < cuentas.length; i++) {
    resumen += `Cédula: ${cuentas[i].cedula} | Saldo: $${cuentas[i].saldo}\n`;
  }

  salida.textContent = resumen;
}
