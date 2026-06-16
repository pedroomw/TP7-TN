import { StyleSheet, Text, View } from 'react-native';

const HandleLogin = () => {

}

const FormIniciarSesion = (setUser, setPassword, setError) => {
    return (
        <View>
            <form onSubmit={HandleLogin(setUser, setPassword, setError)}>
                <input type="text" placeholder="Ingrese su e-mail" id="User"/>
                <input type="text" placeholder="Ingrese su contraseña" id="Password"/>
                <button type="submit">Ingresar</button>
            </form>
        </View>
    )
}   

export default FormIniciarSesion