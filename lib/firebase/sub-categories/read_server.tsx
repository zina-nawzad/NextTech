import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const getSubCategory = async (id: string) => {
  if (!id) throw new Error("Missing sub-category id");

  const snap = await getDoc(doc(db, "sub-categories", id));

  if (!snap.exists()) return null;

  return snap.data();
};
