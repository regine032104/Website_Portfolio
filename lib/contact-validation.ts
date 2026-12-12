/** Shared by the contact form (instant feedback) and the API route (authoritative check). */
export type ContactInput = { fullName: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  const name = v.fullName.trim();
  const email = v.email.trim();
  const subject = v.subject.trim();
  const message = v.message.trim();

  if (!name) e.fullName = "Please enter your full name.";
  else if (name.length < 2) e.fullName = "Your name looks too short.";
  else if (name.length > 100) e.fullName = "Please keep your name under 100 characters.";

  if (!email) e.email = "Please enter your email address.";
  else if (email.length > 254 || !EMAIL.test(email)) e.email = "Please enter a valid email address.";

  if (!subject) e.subject = "Please add a subject.";
  else if (subject.length < 3) e.subject = "The subject should be at least 3 characters.";
  else if (subject.length > 150) e.subject = "Please keep the subject under 150 characters.";

  if (!message) e.message = "Please write a message.";
  else if (message.length < 10) e.message = "The message should be at least 10 characters.";
  else if (message.length > 5000) e.message = "Please keep the message under 5,000 characters.";

  return e;
}
