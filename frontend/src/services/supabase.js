const SESSION_KEY = "finder_auth_session";

export function isDemoEnabled() {
  return import.meta.env.VITE_ENABLE_DEMO === "true";
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function signInWithPassword(email, password) {
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }
  const demoEmail = import.meta.env.VITE_DEMO_EMAIL;
  const demoPassword = import.meta.env.VITE_DEMO_PASSWORD;
  const isDemoUser =
    isDemoEnabled() &&
    Boolean(demoEmail) &&
    email === demoEmail &&
    password === demoPassword;

  const session = {
    user: {
      email,
      name: email.split("@")[0] || "Candidate",
      isDemo: isDemoUser,
    },
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export async function signUpWithPassword(email, password) {
  if (!email || password.length < 6) {
    throw new Error("Enter a valid email and a password of at least 6 characters.");
  }
  return signInWithPassword(email, password);
}

export async function signOut() {
  localStorage.removeItem(SESSION_KEY);
}
