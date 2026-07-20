import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from "firebase/firestore";
import { db, storage } from "../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export const createNewSubCategory = async ({ data, images }: any) => {
  const newId = doc(collection(db, "ids")).id;

  const imageUrls = await Promise.all(
    images.map(async (file: File) => {
      const imageRef = ref(storage, `sub-categories/${newId}/${file.name}`);
      await uploadBytes(imageRef, file);
      return await getDownloadURL(imageRef);
    }),
  );

  await setDoc(doc(db, "sub-categories", newId), {
    ...data,
    id: newId,
    images: imageUrls,
    createdAt: Timestamp.now(),
  });
};

export const updateSubCategory = async ({ id, data, images }: any) => {
  if (!id) throw new Error("Sub-category ID is required");

  const newFiles = images.filter((img: any) => img instanceof File);
  const existingUrls = images.filter((img: any) => typeof img === "string");

  let uploadedUrls: string[] = [];

  if (newFiles.length > 0) {
    uploadedUrls = await Promise.all(
      newFiles.map(async (file: File) => {
        const imageRef = ref(storage, `sub-categories/${id}/${file.name}`);
        await uploadBytes(imageRef, file);
        return await getDownloadURL(imageRef);
      }),
    );
  }

  await setDoc(
    doc(db, "sub-categories", id),
    {
      ...data,
      id,
      images: [...existingUrls, ...uploadedUrls],
      updatedAt: Timestamp.now(),
    },
    { merge: true },
  );
};
export const deleteSubCategory = async ({ id }: { id: string }) => {
  if (!id) throw new Error("Sub-category ID is required");

  await deleteDoc(doc(db, "sub-categories", id));
};
