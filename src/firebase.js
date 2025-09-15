import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, onSnapshot, query, serverTimestamp } from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

let db;
const appId = 'faceattendanceapp-1c977';

const firebaseConfig = {
  apiKey: "AIzaSyCgomYa8XbujjguAM7zElBfe5lJDqO1BOw",
  authDomain: "faceattendanceapp-1c977.firebaseapp.com",
  projectId: "faceattendanceapp-1c977",
  storageBucket: "faceattendanceapp-1c977.appspot.com",
  messagingSenderId: "499051881529",
  appId: "1:499051881529:web:26a78c02aa323674e019e8"
};

export async function setupFirebase(onFacesUpdate, onAttendanceUpdate) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  const auth = getAuth(app);
  onAuthStateChanged(auth, user => {
    if (user) {
      listenFaces(onFacesUpdate);
      listenAttendance(onAttendanceUpdate);
    }
  });
  await signInAnonymously(auth);
}

export function listenFaces(cb) {
  const facesCol = collection(db, 'artifacts', appId, 'public', 'data', 'registered_faces');
  onSnapshot(query(facesCol), snapshot => {
    const faces = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      if (data.descriptor && data.name) {
        const descriptor = new Float32Array(Object.values(data.descriptor));
        faces.push(new faceapi.LabeledFaceDescriptors(data.name, [descriptor]));
      }
    });
    cb(faces);
  });
}

export function listenAttendance(cb) {
  const attendanceCol = collection(db, 'artifacts', appId, 'public', 'data', 'attendance');
  onSnapshot(query(attendanceCol), snapshot => {
    const logEntries = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      if (data.timestamp) logEntries.push({ ...data, id: doc.id, timestamp: data.timestamp.toDate() });
    });
    logEntries.sort((a, b) => b.timestamp - a.timestamp);
    cb(logEntries);
  });
}

export async function addFace(name, descriptor) {
  const facesCol = collection(db, 'artifacts', appId, 'public', 'data', 'registered_faces');
  const descriptorObject = {};
  for (let i = 0; i < descriptor.length; i++) descriptorObject[i] = descriptor[i];
  await addDoc(facesCol, { name, descriptor: descriptorObject });
}

export async function addAttendance(name) {
  const attendanceCol = collection(db, 'artifacts', appId, 'public', 'data', 'attendance');
  await addDoc(attendanceCol, { name, timestamp: serverTimestamp() });
}