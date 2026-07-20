"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../firebase";

export function useAdmins() {
  const { data, error } = useSWRSubscription(["admins"], (key, { next }) => {
    const ref = collection(db, "admins");
    const q = query(ref, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const admins = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        next(null, admins);
      },
      (err) => next(err, null),
    );

    return () => unsubscribe();
  });

  return {
    data: data ?? [],
    error: error?.message || null,
    isLoading: data === undefined,
  };
}
