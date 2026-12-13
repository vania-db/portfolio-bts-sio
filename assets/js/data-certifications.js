// assets/js/data-certifications.js
// Modifie uniquement ce fichier pour ajouter tes 12 logos, images zoomables et liens d'organismes.
window.E5_CERTIFICATIONS = Array.from({ length: 12 }, (_, idx) => {
  const n = String(idx + 1).padStart(2, "0");
  return {
    id: idx + 1,
    slotLabel: `Certification ${n}`,
    title: `Certification ${n} (à compléter)`,
    issuer: `Organisme émetteur ${n}`,
    issuerUrl: "", // Ex: "https://pix.fr" ou "https://secnumacademie.gouv.fr"
    dateObtained: "",
    logo: `assets/img/certs/cert-${n}-logo.png`,
    certificateImage: `assets/img/certs/cert-${n}-zoom.png`
  };
});