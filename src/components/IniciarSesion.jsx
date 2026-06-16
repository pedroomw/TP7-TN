import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

const FormIniciarSesion = ({ setUser, setPassword, handleLogin }) => {
  return (
    <View style={styles.formContainer}>
      
      <TextInput 
        placeholder="Ingrese su e-mail" 
        onChangeText={(text) => setUser(text)}
        style={styles.input}
        autoCapitalize="none"
      />
      
      <TextInput 
        placeholder="Ingrese su contraseña" 
        secureTextEntry={true} // Oculta los caracteres de la contraseña
        onChangeText={(text) => setPassword(text)}
        style={styles.input}
      />
      
      {/* Reemplazamos el button HTML por un TouchableOpacity nativo */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
    maxWidth: 320, // Evita que el formulario se estire infinitamente en la pantalla web
    alignSelf: 'center',
  },
  input: {
    height: 48,
    borderColor: '#8A56FF', // El púrpura exacto de los inputs de la imagen
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    fontSize: 15,
    color: '#000',
  },
  button: {
    backgroundColor: '#8A56FF', // Púrpura del botón principal
    paddingVertical: 14,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    textTransform: 'uppercase', // Fuerza el texto a mayúsculas ("INGRESAR")
  },
  linkButton: {
    paddingVertical: 6,
    alignItems: 'center',
  },
  linkText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default FormIniciarSesion;