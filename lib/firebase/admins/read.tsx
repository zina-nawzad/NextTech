"use client";

import { collection, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "../firebase";

export function useAdmins() {
  const { data, error } = useSWRSubscription(["admins"], (key, { next }) => {
    const ref = collection(db, "admins");

    const unsubscribe = onSnapshot(
      ref,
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
