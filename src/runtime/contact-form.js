import { addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";
import { db } from "./firebase.js";

export function sendMessage(fields) {
  return addDoc(collection(db, 'contactMessages'), { ...fields, createdAt: serverTimestamp() });
}
