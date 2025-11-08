class Alumno {
    nombre: string;
    apellido: string;
    edad: number;

    constructor(nombre: string, apellido: string, edad: number) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
    }

    obtenerNombreCompleto(): string {
        return this.nombre + " " + this.apellido;
    }
}

let listaAlumnos: Alumno[] = [];

let nombres: string[] = ["Daniel", "Ana", "Pedro", "Luisa", "Carlos", "Maria", "Juan", "David", "Sofia", "Miguelito"];

let i = 0;
for (const nombre of nombres) {
    let nuevoAlumno = new Alumno(
        nombre,
        `Apellido${i}`,
        18 + i
    );
    listaAlumnos.push(nuevoAlumno);
    i++;
}


console.log("Lista de 10 Alumnos Creada");
console.log(listaAlumnos);

listaAlumnos.sort((a, b) => {
    if (a.nombre < b.nombre) {
        return -1;
    }
    if (a.nombre > b.nombre) {
        return 1;
    }
    return 0;
});

console.log("Lista Ordenada por Nombre");
console.log(listaAlumnos.map(alumno => alumno.nombre));

console.log("PASO 5: Quitando primero y último");

let primerAlumno = listaAlumnos.shift();
console.log("Se quitó el primer alumno:", primerAlumno);

let ultimoAlumno = listaAlumnos.pop();
console.log("Se quitó el último alumno:", ultimoAlumno);

console.log("--- Resultado Final (8 alumnos) ---");
console.log(listaAlumnos);
console.log(`Tamaño final de la lista: ${listaAlumnos.length}`);