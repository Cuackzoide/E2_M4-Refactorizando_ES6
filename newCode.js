// Objeto que representa a un usuario
const usuario = {
  nombre: "Ana",
  edad: 24,
  ciudad: "Barcelona",
};

// Función tradicional para crear el mensaje de presentación
const crearMensajePresentacion = ({ nombre, edad, ciudad }) => {
  return `Hola, mi nombre es ${nombre} tengo ${edad} años y vivo en la ciudad de ${ciudad}`;
};

console.log(crearMensajePresentacion(usuario));
