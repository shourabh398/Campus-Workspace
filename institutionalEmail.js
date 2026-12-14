// Accepts addresses such as student@iiuc.ac.bd and person@ac.bd.
export function isInstitutionalEmail(value = "") {
  const email = value.trim().toLowerCase();
  return /^[^@\s]+@([a-z0-9-]+\.)*ac\.bd$/.test(email);
}
