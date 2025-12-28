import React, { useState, useEffect } from "react";
import { auth, db } from "./firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import {
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import TasksScreen from "./screens/TasksScreen";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tasks, setTasks] = useState([]);

  const register = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    setScreen("tasks");
  };

  const login = async () => {
    await signInWithEmailAndPassword(auth, email, password);
    setScreen("tasks");
  };

  const addTask = async () => {
    await addDoc(collection(db, "tasks"), {
      title: "New task",
      done: false
    });
    loadTasks();
  };

  const loadTasks = async () => {
    const snapshot = await getDocs(collection(db, "tasks"));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setTasks(data);
  };

  useEffect(() => {
    if (screen === "tasks") {
      loadTasks();
    }
  }, [screen]);

  if (screen === "login") {
    return (
      <LoginScreen
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
        login={login}
        goToRegister={() => setScreen("register")}
      />
    );
  }

  if (screen === "register") {
    return (
      <RegisterScreen
        email={email}
        password={password}
        setEmail={setEmail}
        setPassword={setPassword}
        register={register}
        goToLogin={() => setScreen("login")}
      />
    );
  }

  return (
    <TasksScreen
      tasks={tasks}
      addTask={addTask}
      logout={() => setScreen("login")}
    />
  );
}
