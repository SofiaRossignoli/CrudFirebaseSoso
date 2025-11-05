import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import LoginScreen from "../screens/Login";
import CadastroScreen from "../screens/Cadastro";
import HomeScreen from "../screens/Home";

const Stack = createNativeStackNavigator();

export default function Navigator() {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return null; // aqui entraria uma Splash Screen

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {usuario ? (
          <Stack.Screen name="Home"
                        options={{
                          title: "",
                          headerStyle: {
                            backgroundColor: "#144d40"
                          }
                        }}
          >
            {(props) => <HomeScreen {...props} usuario={usuario} />}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen name="Login"
                          component={LoginScreen} 
                          options={{
                            title: "",
                            headerStyle: {
                              backgroundColor: "#097969"
                            }
                          }}/>
            <Stack.Screen name="Cadastro" 
                          component={CadastroScreen} 
                          options={{
                            title: "",
                            headerStyle: {
                              backgroundColor: "#097969"
                            }
                          }}
                          />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}