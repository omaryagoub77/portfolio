import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { db } from "./firebase.js";

export async function getPublishedPosts() {
  const publishedPosts = query(collection(db, "posts"), where("status", "==", "published"));
  const snapshot = await getDocs(publishedPosts);
  return snapshot.docs
    .map((post) => ({ id: post.id, ...post.data() }))
    .sort((first, second) => (second.publishedAt?.toMillis?.() ?? 0) - (first.publishedAt?.toMillis?.() ?? 0));
}

export async function getPublishedPost(id) {
  if (id.includes('/')) return null;
  const snapshot = await getDoc(doc(db, 'posts', id));
  const post = snapshot.exists() ? snapshot.data() : null;
  return post?.status === 'published' ? post : null;
}
