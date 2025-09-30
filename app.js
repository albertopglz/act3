// Datos de los alumnos directamente en JS
const dataAlumnos = [
  { "nombre": "Ana", "edad": 20, "calificaciones": [90, 85, 88, 92] },
  { "nombre": "Luis", "edad": 22, "calificaciones": [70, 75, 80, 78] },
  { "nombre": "María", "edad": 19, "calificaciones": [95, 93, 97, 99] }
];

// Clase Alumno
class Alumno {
  constructor(nombre, edad, calificaciones) {
    this.nombre = nombre;
    this.edad = edad;
    this.calificaciones = calificaciones;
  }

  promedio() {
    let sum = this.calificaciones.reduce((a, b) => a + b, 0);
    return (sum / this.calificaciones.length).toFixed(2);
  }

  detalleHTML() {
    return `
      <div class="card">
        <h2>${this.nombre}</h2>
        <p>Edad: ${this.edad}</p>
        <p>Calificaciones: ${this.calificaciones.join(", ")}</p>
        <p><strong>Promedio:</strong> ${this.promedio()}</p>
      </div>
    `;
  }
}

// Clase App
class App {
  constructor() {
    this.alumnos = [];
  }

  async cargarDatos() {
    this.alumnos = dataAlumnos.map(a => new Alumno(a.nombre, a.edad, a.calificaciones));
  }

  mostrarLista() {
    const cont = document.getElementById("contenido");
    cont.innerHTML = "<h2>Lista de Alumnos</h2>";
    this.alumnos.forEach(al => {
      cont.innerHTML += `
        <div class="card">
          <h3>${al.nombre}</h3>
          <p>Edad: ${al.edad}</p>
        </div>
      `;
    });
  }

  mostrarDetalle() {
    const cont = document.getElementById("contenido");
    cont.innerHTML = "<h2>Detalle de Todos los Alumnos</h2>";
    if (this.alumnos.length > 0) {
      this.alumnos.forEach(al => {
        cont.innerHTML += al.detalleHTML();
      });
    } else {
      cont.innerHTML += "<p>No hay alumnos disponibles.</p>";
    }
  }

  mostrarPromedio() {
    const cont = document.getElementById("contenido");
    cont.innerHTML = "<h2>Promedios de Alumnos</h2>";
    this.alumnos.forEach(al => {
      cont.innerHTML += `
        <div class="card">
          <h3>${al.nombre}</h3>
          <p>Promedio: ${al.promedio()}</p>
        </div>
      `;
    });
  }
}

// Instancia global
const app = new App();

// Cargar datos y mostrar lista automáticamente
(async () => {
  await app.cargarDatos();
  app.mostrarLista();
})();
