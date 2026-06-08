import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const getAdmin = async (id: string) => {
  if (!id) throw new Error("Missing admin id");

  const snap = await getDoc(doc(db, "admins", id));

  if (!snap.exists()) return null;

  return snap.data();
};
