import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "firebase/firestore";

/* ------------------ USUÁRIOS ------------------ */

export async function addUsuario(data) {
  return await addDoc(collection(db, "usuarios"), data);
}

export async function getUsuarios() {
  const snap = await getDocs(collection(db, "usuarios"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteUsuario(id) {
  return await deleteDoc(doc(db, "usuarios", id));
}

/* ------------------ ESPAÇOS ------------------ */

export async function addEspaco(data) {
  return await addDoc(collection(db, "espacos"), data);
}

export async function getEspacos() {
  const snap = await getDocs(collection(db, "espacos"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteEspaco(id) {
  return await deleteDoc(doc(db, "espacos", id));
}

/* ------------------ RESERVAS ------------------ */

export async function addReserva(data) {
  const reservas = await getReservas();

  // prevenção de conflito
  reservas.forEach((r) => {
    const inicio = new Date(data.inicio);
    const fim = new Date(data.fim);

    const rInicio = new Date(r.inicio);
    const rFim = new Date(r.fim);

    const conflito =
      (inicio >= rInicio && inicio < rFim) ||
      (fim > rInicio && fim <= rFim) ||
      (inicio <= rInicio && fim >= rFim);

    if (data.espacoId === r.espacoId && conflito) {
      throw new Error("Conflito de horário detectado!");
    }
  });

  return await addDoc(collection(db, "reservas"), data);
}

export async function getReservas() {
  const snap = await getDocs(collection(db, "reservas"));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteReserva(id) {
  return await deleteDoc(doc(db, "reservas", id));
}
