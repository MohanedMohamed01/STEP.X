import * as Yup from "yup";

// Validation schemas (Yup) used by the Login and Register forms (Formik).

export const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  password: Yup.string().required("Password is required."),
  remember: Yup.boolean(),
});

export const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Name must be at least 3 characters.")
    .required("Full name is required."),
  email: Yup.string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters.")
    .matches(/[A-Za-z]/, "Password must contain letters.")
    .matches(/[0-9]/, "Password must contain numbers.")
    .required("Password is required."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match.")
    .required("Please confirm your password."),
  terms: Yup.boolean().oneOf([true], "Please accept the terms to continue."),
});

// Front-end only auth storage for the StepX demo.
// There is no backend yet, so registered users are kept in
// localStorage with a SHA-256 hash of the password (never plain text).

const USERS_KEY = "stepx_users";
const SESSION_KEY = "stepx_session";

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function registerUser({ name, email, password }) {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (users.some((user) => user.email === normalizedEmail)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const user = {
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  };

  saveUsers([...users, user]);
  return { ok: true, user: { name: user.name, email: user.email } };
}

export async function loginUser({ email, password, remember }) {
  const users = readUsers();
  const normalizedEmail = email.trim().toLowerCase();
  const user = users.find((item) => item.email === normalizedEmail);

  if (!user) {
    return {
      ok: false,
      error: "No account found with this email. Create an account first.",
    };
  }

  if (user.passwordHash !== (await hashPassword(password))) {
    return { ok: false, error: "Incorrect password. Please try again." };
  }

  const session = { name: user.name, email: user.email };
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(session));
  window.dispatchEvent(new Event("stepx-auth-change"));

  return { ok: true, user: session };
}

export function getSession() {
  try {
    return (
      JSON.parse(localStorage.getItem(SESSION_KEY)) ||
      JSON.parse(sessionStorage.getItem(SESSION_KEY)) ||
      null
    );
  } catch {
    return null;
  }
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event("stepx-auth-change"));
}
