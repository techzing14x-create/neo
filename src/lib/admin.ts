import { db } from "./db";

export async function signInAdmin(email: string, password: string) {
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOutAdmin() {
  await db.auth.signOut();
}

export async function getSession() {
  const { data } = await db.auth.getSession();
  return data.session;
}
