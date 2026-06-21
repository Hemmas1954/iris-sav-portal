// ===== HELPER UTILITIES =====

export function getEtapeIndex(etat_demande) {
  const e = etat_demande?.toLowerCase() || "";
  if (e.includes("livré") || e.includes("livraison")) return 4;
  if (
    e.includes("reparation effectuée") ||
    e.includes("test") ||
    e.includes("bulletin")
  )
    return 3;
  if (
    e.includes("reparation") ||
    e.includes("attente pdr") ||
    e.includes("manque pdr")
  )
    return 2;
  if (e.includes("diagnostic") || e.includes("affectation")) return 1;
  return 0;
}

export function getStatusColor(etat_demande) {
  const e = etat_demande?.toLowerCase() || "";
  if (e.includes("livré") && e.includes("réparé"))
    return { bg: "#d1fae5", text: "#065f46", border: "#34d399" };
  if (e.includes("livré") && e.includes("non"))
    return { bg: "#fee2e2", text: "#7f1d1d", border: "#f87171" };
  if (e.includes("annulée"))
    return { bg: "#f3f4f6", text: "#6b7280", border: "#9ca3af" };
  if (
    e.includes("cours") ||
    e.includes("diagnostic") ||
    e.includes("reparation")
  )
    return { bg: "#dbeafe", text: "#1e3a5f", border: "#60a5fa" };
  return { bg: "#fef3c7", text: "#92400e", border: "#fbbf24" };
}

export function maskPhone(tel) {
  if (!tel) return "—";
  const t = String(tel);
  return t.slice(0, 4) + "XXXXXX" + t.slice(-2);
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("fr-DZ", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
