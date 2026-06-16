Una aplicación móvil y web minimalista desarrollada en React Native (con Expo) que implementa un flujo de autenticación local mediante credenciales hardcodeadas, siguiendo fielmente las pautas de diseño y maquetación requeridas.

🚀 Características
⚛️ React Native Nativo: Componentes 100% nativos (TextInput, TouchableOpacity, View, Text) compatibles con Web y Mobile.

🔒 Validación Local: Lógica de inicio de sesión basada en un objeto de usuario estático.

🎨 Estilo Fiel a la Maqueta: Interfaz unificada con paleta de colores púrpura (#8A56FF), inputs con bordes personalizados y botones optimizados.

⚠️ Manejo de Errores Dinámico: Renderizado condicional de mensajes de error y estados de éxito en tiempo real.

📂 Estructura Principal del Proyecto
El proyecto mantiene una estructura limpia sin archivos redundantes:

Plaintext
├── src/
│   ├── assets/
│   │   └── CocaCola-Logo.png       # Logo de la pantalla principal
│   ├── components/
│   │   └── IniciarSesion.jsx       # Formulario y estilos de los inputs
│   └── objects/
│       └── Users.js                # Credenciales del usuario hardcodeado
├── App.jsx                         # Componente raíz y lógica de estados
├── package.json                    # Dependencias del proyecto
└── README.md                       # Documentación
🔑 Credenciales de Prueba
Para testear la validación del formulario, utiliza los siguientes datos de acceso configurados en Users.js:

E-mail: malowicki.pedro@gmail.com

Contraseña: holasoypedroxd

🛠️ Instalación y Ejecución
Sigue estos pasos para clonar el proyecto y levantarlo en tu entorno local:

Instalar las dependencias:

npm install


2. **Iniciar el proyecto en la Web:**
   ```bash
npx expo start --web
(O usa npm run web si tienes configurado el script en tu package.json)

Iniciar en entorno Mobile (Opcional):

Bash
npx expo start
   Escanea el código QR con la app de **Expo Go** en tu dispositivo iOS o Android.

---

## 📝 Reglas de Validación Implementadas

* **Fallo de Autenticación:** Si los campos no coinciden con los datos de `Users.js`, se muestra en pantalla el texto exacto: *"Usuario o contraseña incorrectos, vuelva a intentar"*.
* **Autenticación Exitosa:** Se limpia el estado de error, se oculta el formulario y se despliega una pantalla de bienvenida personalizada.



## Reflexion sobre el trabajo
Trabajar con React Native ofrece una transición sumamente fluida para quienes venimos del entorno de React, ya que compartimos exactamente la misma lógica de estados, hooks y la arquitectura basada en componentes. Sin embargo, el verdadero choque cultural —y el aprendizaje más interesante de todo este proceso— radica en comprender que, a pesar de utilizar la misma familiar sintaxis JSX, el motor de renderizado no compila hacia el DOM de un navegador web, sino hacia componentes nativos del dispositivo.

Es un rito de paso clásico intentar arrastrar los viejos hábitos de la web escribiendo etiquetas como <form>, <div> o <button>. Al principio, es fácil frustrarse al ver una pantalla en blanco, pero ese momento "¡eureka!" donde entiendes que React Native no traduce HTML, sino que lo reemplaza por abstracciones nativas como <View>, <TextInput> y <TouchableOpacity>, cambia por completo tu perspectiva. Al final del día, te das cuenta de que no estás usando la semántica tradicional de la web, sino primitivas optimizadas para interfaces móviles y táctiles.

Por otro lado, la gestión de diseño mediante el módulo StyleSheet me pareció un acierto absoluto. A diferencia del CSS tradicional, donde las reglas pueden colisionar globalmente de forma caótica, el enfoque de StyleSheet.create obliga a mantener los estilos ordenados, encapsulados y vinculados directamente a cada componente mediante referencias limpias y predecibles como styles.input.

Este proyecto fue clave para asimilar estas diferencias. Descubrir la potencia de propiedades específicas de los componentes de React Native, como el manejo directo de strings con onChangeText o la propiedad secureTextEntry en el <TextInput>, demuestra lo bien diseñada que está la librería para crear experiencias de usuario robustas. Estructurar la lógica de un formulario adaptando estos contenedores nativos fue un desafío que definitivamente transformó mi manera de tirar código.