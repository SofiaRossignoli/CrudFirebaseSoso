import 'react-native-gesture-handler';
import React, { useEffect } from "react";
import Navigator from "./src/navigation/Navigator";
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';

export default function App() {

    useEffect(() => {
        const user = onAuthStateChanged(auth, (usuario) => {
            console.log("USUARIO AUTENTICADO" + usuario);
        });
        return () => user;
    }, []);
 return <Navigator />;
}