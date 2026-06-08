import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { db, storage } from "../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export const createNewBrand = async ({ data, images }: any) => {
  const newId = doc(collection(db, "ids")).id;

  const imageUrls = await Promise.all(
    images.map(async (file: File) => {
      const imageRef = ref(storage, `brands/${newId}/${file.name}`);
      await uploadBytes(imageRef, file);
      return await getDownloadURL(imageRef);
    }),
  );

  await setDoc(doc(db, "brands", newId), {
    ...data,
    id: newId,
    images: imageUrls,
    createdAt: Timestamp.now(),
  });
};

export const updateBrand = async ({ id, data, images }: any) => {
  if (!id) throw new Error("Brand ID is required");

  let imageUrls: string[] = [];

  if (images?.length) {
    imageUrls = await Promise.all(
      images.map(async (file: File) => {
        const imageRef = ref(storage, `brands/${id}/${file.name}`);
        await uploadBytes(imageRef, file);
        return await getDownloadURL(imageRef);
      }),
    );
  }

  await setDoc(
    doc(db, "brands", id),
    {
      ...data,
      id,
      ...(imageUrls.length > 0 && { images: imageUrls }),
      updatedAt: Timestamp.now(),
    },
    { merge: true },
  );
};

export const deleteBrand = async ({ id }: { id: string }) => {
  if (!id) throw new Error("Brand ID is required");

  await deleteDoc(doc(db, "brands", id));
};
