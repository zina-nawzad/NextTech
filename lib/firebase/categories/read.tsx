"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../firebase";

export function useCategories() {
  const { data, error } = useSWRSubscription(
    ["categories"],
    (key, { next }) => {
      const ref = collection(db, "categories");

      const q = query(ref, orderBy("createdAt", "desc"));

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const categories = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          next(null, categories);
        },
        (err) => next(err, null),
      );

      return () => unsubscribe();
    },
  );

  return {
    data: data ?? [],
    error: error?.message || null,
    isLoading: data === undefined,
  };
}
