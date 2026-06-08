import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export const getBrand = async (id: string) => {
  if (!id) throw new Error("Missing brand id");

  const snap = await getDoc(doc(db, "brands", id));

  if (!snap.exists()) return null;

  return snap.data();
};
