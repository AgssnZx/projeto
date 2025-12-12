const BASE = "http://localhost:3001/api";

export async function getEspacos() {
  const r = await fetch(`${BASE}/espacos`);
  return r.json();
}

export async function createEspaco(data) {
  const r = await fetch(`${BASE}/espacos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return r.json();
}

export async function getUsuarios() {
  const r = await fetch(`${BASE}/usuarios`);
  return r.json();
}

export async function createUsuario(data) {
  const r = await fetch(`${BASE}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return r.json();
}

export async function getReservas() {
  const r = await fetch(`${BASE}/reservas`);
  return r.json();
}

export async function createReserva(data) {
  const r = await fetch(`${BASE}/reservas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return r;
}
