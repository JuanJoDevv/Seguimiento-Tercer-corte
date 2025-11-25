export {}; // asegura que es módulo

interface Cuenta {
  cedula: string;
  pin: string;
  saldo: number;
}

const cuentas: Cuenta[] = [
  { cedula: "123", pin: "1111", saldo: 500000 },
  { cedula: "456", pin: "2222", saldo: 300000 },
  { cedula: "789", pin: "3333", saldo: 1000000 }
];

let usuarioActual: Cuenta | null = null;

function login(): boolean {
  if (usuarioActual) return true;
  const cedula = prompt("Ingrese su cédula:");
  const pin = prompt("Ingrese su PIN:");
  if (!cedula || !pin) {
    alert("Debe ingresar ambos campos.");
    return false;
  }
  const cuenta = cuentas.find(c => c.cedula === cedula && c.pin === pin) ?? null;
  if (!cuenta) {
    alert("Cédula o PIN incorrecto.");
    return false;
  }
  usuarioActual = cuenta;
  alert(`Bienvenido ${cedula}`);
  return true;
}

function retirarDinero(): void {
  if (!login()) return;
  const entrada = prompt("Monto a retirar (múltiplos de 50,000):");
  const monto = entrada ? Number(entrada) : NaN;
  const salida = document.getElementById("salida");
  if (!salida) return;
  if (!Number.isFinite(monto) || monto <= 0) {
    salida.textContent = "Monto inválido."; return;
  }
  if (monto % 50000 !== 0) {
    salida.textContent = "El monto debe ser múltiplo de 50,000."; return;
  }
  if (!usuarioActual || usuarioActual.saldo < monto) {
    salida.textContent = "Fondos insuficientes."; return;
  }
  usuarioActual.saldo -= monto;
  salida.textContent = `Retiro exitoso de $${monto}.\nSaldo actual: $${usuarioActual.saldo}`;
}

function depositarDinero(): void {
  if (!login()) return;
  const entrada = prompt("Monto a depositar:");
  const monto = entrada ? Number(entrada) : NaN;
  const salida = document.getElementById("salida");
  if (!salida) return;
  if (!Number.isFinite(monto) || monto <= 0) {
    salida.textContent = "Monto inválido."; return;
  }
  if (!usuarioActual) return;
  usuarioActual.saldo += monto;
  salida.textContent = `Depósito exitoso de $${monto}.\nSaldo actual: $${usuarioActual.saldo}`;
}

function transferirDinero(): void {
  if (!login()) return;
  const cedulaDestino = prompt("Cédula de destino:");
  const entrada = prompt("Monto a transferir:");
  const monto = entrada ? Number(entrada) : NaN;
  const salida = document.getElementById("salida");
  if (!salida) return;
  if (!cedulaDestino || !Number.isFinite(monto) || monto <= 0) {
    salida.textContent = "Datos inválidos."; return;
  }
  const destino = cuentas.find(c => c.cedula === cedulaDestino) ?? null;
  if (!destino) {
    salida.textContent = "Cuenta de destino no encontrada."; return;
  }
  if (!usuarioActual || usuarioActual.saldo < monto) {
    salida.textContent = "Fondos insuficientes."; return;
  }
  usuarioActual.saldo -= monto;
  destino.saldo += monto;
  salida.textContent = `Transferencia de $${monto} realizada a ${cedulaDestino}.\nSaldo actual: $${usuarioActual.saldo}`;
}

function consultarSaldo(): void {
  if (!login()) return;
  const salida = document.getElementById("salida");
  if (!salida || !usuarioActual) return;
  salida.textContent = `Saldo actual: $${usuarioActual.saldo}`;
}

function verTodasCuentas(): void {
  const salida = document.getElementById("salida");
  if (!salida) return;
  salida.textContent = `Cuentas:\n${cuentas.map(c => `Cédula: ${c.cedula} | Saldo: $${c.saldo}`).join("\n")}`;
}

// Conectar eventos cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  const btnRetirar = document.getElementById("btn-retirar");
  const btnDepositar = document.getElementById("btn-depositar");
  const btnTransferir = document.getElementById("btn-transferir");
  const btnSaldo = document.getElementById("btn-saldo");
  const btnVer = document.getElementById("btn-ver");

  btnRetirar?.addEventListener("click", retirarDinero);
  btnDepositar?.addEventListener("click", depositarDinero);
  btnTransferir?.addEventListener("click", transferirDinero);
  btnSaldo?.addEventListener("click", consultarSaldo);
  btnVer?.addEventListener("click", verTodasCuentas);
});