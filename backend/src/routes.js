const express = require("express");
const router = express.Router();
const db = require("./firebase");
const { hasConflict } = require("./helpers");

// --- ESPAÇOS ---
router.post("/espacos", async (req, res) => {
  try {
    const data = req.body;
    const ref = await db.collection("espacos").add(data);
    res.status(201).send({ id: ref.id, ...data });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/espacos", async (req, res) => {
  try {
    const snap = await db.collection("espacos").get();
    res.send(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

router.get("/espacos/:id", async (req, res) => {
  try {
    const doc = await db.collection("espacos").doc(req.params.id).get();
    if (!doc.exists) return res.status(404).send({ error: "Espaço não encontrado" });
    res.send({ id: doc.id, ...doc.data() });
  } catch (err) { res.status(500).send({ error: err.message }); }
});

// --- USUÁRIOS ---
router.post("/usuarios", async (req, res) => {
  try {
    const ref = await db.collection("usuarios").add(req.body);
    res.status(201).send({ id: ref.id, ...req.body });
  } catch (err) { res.status(500).send({ error: err.message }); }
});

router.get("/usuarios", async (req, res) => {
  try {
    const snap = await db.collection("usuarios").get();
    res.send(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  } catch (err) { res.status(500).send({ error: err.message }); }
});

// --- RESERVAS ---
router.post("/reservas", async (req, res) => {
  try {
    const { espacoId, usuarioId, inicio, fim, descricao } = req.body;
    if (!espacoId || !usuarioId || !inicio || !fim) {
      return res.status(400).send({ error: "Campos obrigatórios: espacoId, usuarioId, inicio, fim" });
    }

    // verifica conflitos no mesmo espaço
    const snap = await db.collection("reservas").where("espacoId", "==", espacoId).get();
    const conflito = snap.docs.some(d => {
      const r = d.data();
      return hasConflict(r.inicio, r.fim, inicio, fim);
    });

    if (conflito) return res.status(400).send({ error: "Conflito de horário detectado!" });

    const toSave = { espacoId, usuarioId, inicio, fim, descricao: descricao || "", createdAt: new Date().toISOString() };
    const ref = await db.collection("reservas").add(toSave);
    res.status(201).send({ id: ref.id, ...toSave });
  } catch (err) { res.status(500).send({ error: err.message }); }
});

router.get("/reservas", async (req, res) => {
  try {
    const snap = await db.collection("reservas").get();
    res.send(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  } catch (err) { res.status(500).send({ error: err.message }); }
});

router.get("/reservas/espaco/:espacoId", async (req, res) => {
  try {
    const snap = await db.collection("reservas").where("espacoId", "==", req.params.espacoId).get();
    res.send(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  } catch (err) { res.status(500).send({ error: err.message }); }
});

module.exports = router;
