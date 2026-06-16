import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import FormIniciarSesion from './src/components/IniciarSesion.jsx'
import {useState} from 'react'

export default function App() {
  const [user, setUser] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  return (
    <View style={styles.container}>
      <Image source={require("./src/assets/CocaCola-Logo.png")} alt="tatatat" />
      <FormIniciarSesion setUser = {setUser} setPassword = {setPassword} setError = {setError}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
