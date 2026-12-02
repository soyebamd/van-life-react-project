// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore/lite";

console.log(collection, getDocs, "firebase is working");

const firebaseConfig = {
  apiKey: "AIzaSyDKvjjNWTU5bxAnXDTsYZH6zHIpgB4lICU",
  authDomain: "vanlife-f4931.firebaseapp.com",
  databaseURL: "https://vanlife-f4931-default-rtdb.firebaseio.com",
  projectId: "vanlife-f4931",
  storageBucket: "vanlife-f4931.firebasestorage.app",
  messagingSenderId: "343615543368",
  appId: "1:343615543368:web:ee7a104482b214f193e07d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

//start fetching data below

const response = collection(db, "vans");

async function getData() {
  const snapshot = await getDocs(response);
  const vans = snapshot.map((doc) => ({
    // doc.data() is never undefined for query doc snapshots
    ...doc.data(),
    id: doc.id,
  }));

  console.log(vans);
}

getData();

export async function fetchData() {
  const response = await fetch("/api/host/vans");

  if (!response.ok) {
    throw {
      message: "Failed to fetch vans",
      status: response.status,
      statusText: response.statusText,
      url: response.url,
    };

    //  throw new Error(`Failed to fetch vans: ${response.status}`);

    // throw new Error(`HTTP Error: ${response.status} - ${response.statusText}`);
  }

  const data = await response.json();

  return data.vans;
}

export async function loginUser(creds) {
  const res = await fetch("/api/login", {
    method: "post",
    body: JSON.stringify(creds),
  });
  const data = await res.json();

  if (!res.ok) {
    throw {
      message: data.message,
      statusText: res.statusText,
      status: res.status,
    };
  }

  return data;
}
