"use client";

import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../firebase";

export function useProducts() {
  const { data, error } = useSWRSubscription(["products"], (key, { next }) => {
    const ref = collection(db, "products");
    const q = query(ref, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const products = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        next(null, products);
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
