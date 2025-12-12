function toMillis(isoOrDate) {
  const d = (typeof isoOrDate === "string") ? new Date(isoOrDate) : isoOrDate;
  return d instanceof Date && !isNaN(d) ? d.getTime() : null;
}

function hasConflict(existingInicio, existingFim, novoInicio, novoFim) {
  const ei = toMillis(existingInicio);
  const ef = toMillis(existingFim);
  const ni = toMillis(novoInicio);
  const nf = toMillis(novoFim);
  if (!ei || !ef || !ni || !nf) return true; // segurança: tratar inválido como conflito
  // overlap condition
  return (ni < ef) && (nf > ei);
}

module.exports = { toMillis, hasConflict };
