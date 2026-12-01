export function validateTask(data) {
  const title = String(data.title || "").trim();
  const subject = String(data.subject || "").trim();
  const dueDate = String(data.dueDate || "").trim();

  if (!title || !subject || !dueDate) {
    return { ok: false, error: "Please fill in all fields." };
  }
  if (title.length > 80 || subject.length > 40) {
    return { ok: false, error: "Title or subject is too long." };
  }

  // Check date shape AND actual calendar validity.
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dueDate);
  if (!match) {
    return { ok: false, error: "Please enter a valid date." };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const realDate = new Date(Date.UTC(year, month - 1, day));
  const isRealDate = realDate.getUTCFullYear() === year &&
    realDate.getUTCMonth() === month - 1 &&
    realDate.getUTCDate() === day;
  if (!isRealDate) {
    return { ok: false, error: "Please enter a real date." };
  }

  return { ok: true, value: { title, subject, dueDate } };
}
