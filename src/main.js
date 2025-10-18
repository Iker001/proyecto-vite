
const app = document.getElementById('app')//Seleccionando el elemanto de html con id "app"
const cabecera = document.createElement('h1');
cabecera.textContent = 'Hola desde proyecto en vite';
cabecera.style.color = 'blue';
//Añadir el h1 al div con id app
app.appendChild(cabecera);
//Agregar un parrafo
const parrafo = document.createElement('p');
parrafo.textContent = 'Es un parrafo';
parrafo.style.color = 'blue';
app.appendChild(parrafo)

//Agregar varios equetiquetas al mismo tiempo
//let nombre = 'Monse'
const contenido = `
  <div class = "Mensaje">
  <h2> Bienvenido a mi proyecto ${nombre}</h2>
  <p>Este es mi proyecto es utilizando vite con JavaScript...</p>
  </div>
`
const contenedor = document.createElement('div');
contenedor.innerHTML = contenido;
app.appendChild(contenedor);

//Implementar que cada vez que cargue solo muestre 
//un nombre de forma aleatoria
//Cuenta github y en git

// Lista de nombres
const nombres = ['Iker', 'Aylin', 'Emir', 'Selin', 'Deniz', 'Lara', 'Kaan', 'Leyla'];

function lanzarNombre() {
  const indice = Math.floor(Math.random() * nombres.length);
  return nombres[indice];
}

// Elegir un nombre al cargar (una sola vez)
const nombreElegido = lanzarNombre();

// Mostrar en consola
console.log('El nombre elegido al azar es: ' + nombreElegido);

// Si estamos en el navegador, mostrar en la página (opcional)
if (typeof document !== 'undefined' && document.body) {
  // Evitar sobrescribir completamente la página si ya hay contenido
  const container = document.getElementById('app') || document.body;
  const nodo = document.createElement('div');
  nodo.innerHTML = `\n    <h2 style="font-family:sans-serif;text-align:center;margin-top:100px;">\n      El nombre elegido al azar es: <span style="color:#0077cc;">${nombreElegido}</span>\n    </h2>`;
  container.appendChild(nodo);
}

//Implementar que cada vez que cargue un nombre de usuario del arreglo solo muestre un nombre de forma aleatoria

//EVENTOS 
const htmlContenerdorCounter = `
<div>
  <h2>Contador</h2>
  <p id="valorContador">0</p>
  <button id="Btnincrementar">Incrementar</button>
  <button id="Btndecrementar">Decrementar</button>
</div>`
const contenedorCounter = document.createElement('div');
contenedorCounter.innerHTML = htmlContenerdorCounter;
app.appendChild(contenedorCounter);

let contador = 0;

const valorContador = document.getElementById('valorContador');
const Btnincrementar = document.getElementById('Btnincrementar');
const Btndecrementar = document.getElementById('Btndecrementar');

Btnincrementar.addEventListener('click', () => {
  contador++
  valorContador.textContent = contador;
});

Btndecrementar.addEventListener('click', () => {
  contador--;
  valorContador.textContent = contador;
});
