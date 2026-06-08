import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const getCategory = async (id: string) => {
  if (!id) throw new Error("Missing category id");

  const snap = await getDoc(doc(db, "categories", id));

  if (!snap.exists()) return null;

  return snap.data();
};
