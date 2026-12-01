export const formatMontant = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

export const formatDate = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC" });
