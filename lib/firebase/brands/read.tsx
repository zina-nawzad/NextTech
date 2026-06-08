"use client";

import { collection, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../firebase";

export function useBrands() {
  const { data, error } = useSWRSubscription(
    ["brands"],
    (key, { next }) => {
      const ref = collection(db, "brands");

      const unsubscribe = onSnapshot(
        ref,
        (snapshot) => {
          const brands = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));

          next(null, brands);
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
