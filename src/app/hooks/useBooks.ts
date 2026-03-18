import { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  addDoc,
  query,
  orderBy,
  where,
  doc,
  updateDoc
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../services/firebase';
import { Book } from '../data/books';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all books (real-time)
  useEffect(() => {
    const q = query(collection(db, "books"), orderBy("title"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Book[];
      setBooks(bookData);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Add a new book (with file upload)
  const addBook = async (bookData: Omit<Book, 'id'>, coverFile?: File, pdfFile?: File) => {
    let coverUrl = bookData.cover;
    let pdfUrl = bookData.pdfUrl || "";

    if (coverFile) {
      const coverRef = ref(storage, `covers/${Date.now()}_${coverFile.name}`);
      await uploadBytes(coverRef, coverFile);
      coverUrl = await getDownloadURL(coverRef);
    }

    if (pdfFile) {
      const pdfRef = ref(storage, `pdfs/${Date.now()}_${pdfFile.name}`);
      await uploadBytes(pdfRef, pdfFile);
      pdfUrl = await getDownloadURL(pdfRef);
    }

    return addDoc(collection(db, "books"), {
      ...bookData,
      cover: coverUrl,
      pdfUrl: pdfUrl,
      createdAt: new Date().toISOString()
    });
  };

  const updateBookProgress = async (id: string, progress: number) => {
    const bookRef = doc(db, "books", id);
    return updateDoc(bookRef, { progress });
  };

  return { books, loading, addBook, updateBookProgress };
}
