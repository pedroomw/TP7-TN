import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import FormIniciarSesion from './src/components/IniciarSesion.jsx'
import {useState} from 'react'
import {User1} from './src/objects/Users.js'

export default function App() {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loggedIn, setLoggedIn] = useState(false)

  const handleLogin = () =>{
    if(user === User1.username && password === User1.password)
    {
      setLoggedIn(true)
    } else{
      setError("Usuario o contraseña incorrectos")
    }
  }

  return (
 <View style={styles.container}>
      {/* BARRA SUPERIOR (HEADER) */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Login App (Apellido, Apellido)</Text>
      </View>

      {/* CONTENIDO CENTRAL */}
      <View style={styles.content}>
        {loggedIn ? (
          <Text style={styles.welcomeText}>¡Bienvenido, {User1.username}!</Text>
        ) : (
          <>
            <View style={styles.logoContainer}>
              <Image 
                source={require("./src/assets/CocaCola-Logo.png")} 
                style={styles.logo} 
              />
            </View>
            
            <FormIniciarSesion 
              setUser={setUser} 
              setPassword={setPassword} 
              handleLogin={handleLogin}
            />
            
            {/* MENSAJE DE ERROR ESTILADO */}
            {error && <Text style={styles.errorText}>{error}</Text>}
          </>
        )}
      </View>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2', // Fondo gris claro sutil de la imagen
  },
  header: {
    backgroundColor: '#8A56FF', // El púrpura exacto de la captura
    paddingTop: 40, 
    paddingBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  logoContainer: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 4,
    marginBottom: 30,
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  logo: {
    width: 220,
    height: 90,
    resizeMode: 'contain',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 15,
    textAlign: 'center',
    maxWidth: 320,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#8A56FF',
  }
});
