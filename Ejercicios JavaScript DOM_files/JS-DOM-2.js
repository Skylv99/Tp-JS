// --- DATOS DE EJEMPLO ---
const datos3 = [10, 5, 22, 7, 30, 1]; // Para Ejercicio 3
const datos5_1 = "Hola";
const datos5_2 = "Mundo";
const datos6 = [1, 2, 3, 4, 5]; // Para Ejercicio 6
const datos7 = ["manzana", "pera", "kiwi", "fresa", "mango"]; // Para Ejercicio 7
const datos9_texto = "El pájaro azul vuela alto. El pájaro come gusanos."; // Para Ejercicio 9
const datos9_buscar = "pájaro";
const datos9_reemplazar = "colibrí";
const datos10 = ["rojo", "verde", "azul", "amarillo"]; // Para Ejercicio 10


// ----------------------------------------------------
// EJERCICIO 1: Cuadrado (Función flecha)
// ----------------------------------------------------
const calcularCuadrado = (numero) => numero * numero;

function ejercicio1() {
    const inputNum = document.getElementById("num1").value;
    const num = parseInt(inputNum);
    
    if (!isNaN(num)) {
        const resultado = calcularCuadrado(num);
        document.getElementById("resultado1").textContent = `El cuadrado de ${num} es: ${resultado}`;
    } else {
        document.getElementById("resultado1").textContent = "Por favor, introduce un número válido.";
    }
}


// ----------------------------------------------------
// EJERCICIO 2: Convertir texto y mostrarlo (innerHTML)
// ----------------------------------------------------
function ejercicio2() {
    const textoOriginal = "<h1>Título de prueba</h1><p>Esto es un párrafo con <strong>negrita</strong>.</p>";
    const divResultado = document.getElementById("resultado2");
    
    // Usar innerHTML para interpretar el string como HTML
    divResultado.innerHTML = textoOriginal; 
}
// Ejecutar al cargar para que se vea el resultado inmediatamente
ejercicio2();


// ----------------------------------------------------
// EJERCICIO 3: Filtrar números y crear elementos en el DOM
// ----------------------------------------------------
function ejercicio3() {
    // Filtrar números mayores que 10
    const nuevoArray = datos3.filter(num => num > 10);
    
    const divResultado = document.getElementById("resultado3");
    divResultado.textContent = `Números originales: [${datos3.join(', ')}]`;
    
    // Escribir el nuevo array dentro del <div>
    const pNuevo = document.createElement('p');
    pNuevo.textContent = `Números filtrados (>10): [${nuevoArray.join(', ')}]`;
    
    divResultado.appendChild(pNuevo);
}


// ----------------------------------------------------
// EJERCICIO 4: Verificar subcadena y cambiar color
// ----------------------------------------------------
function ejercicio4() {
    const texto = "El perro y el gato juegan";
    const palabra = "gato";
    const divResultado = document.getElementById("resultado4");

    if (texto.includes(palabra)) {
        divResultado.classList.remove('fondo-rojo');
        divResultado.classList.add('fondo-verde');
        divResultado.textContent += " -> ¡Sí, está!";
    } else {
        divResultado.classList.remove('fondo-verde');
        divResultado.classList.add('fondo-rojo');
        divResultado.textContent += " -> ¡No, no está!";
    }
}


// ----------------------------------------------------
// EJERCICIO 5: Unir cadenas y agregar clase
// ----------------------------------------------------
function ejercicio5() {
    const cadenaUnida = datos5_1 + " " + datos5_2;
    const resultadoMayusculas = cadenaUnida.toUpperCase();
    
    const pResultado = document.getElementById("resultado5");
    pResultado.textContent = resultadoMayusculas;
    
    // Agregar la clase "resaltado"
    pResultado.classList.add("resaltado");
}


// ----------------------------------------------------
// EJERCICIO 6: Sumar array y mostrarlo en el DOM
// ----------------------------------------------------
function ejercicio6() {
    // Usar reduce para sumar el array
    const suma = datos6.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    
    const divResultado = document.getElementById("resultado6");
    divResultado.innerHTML = `Array: [${datos6.join(', ')}]<br>La suma total es: <strong>${suma}</strong>`;
}


// ----------------------------------------------------
// EJERCICIO 7: Filtrar + mayúsculas + crear elementos
// ----------------------------------------------------
function ejercicio7() {
    const divResultado = document.getElementById("resultado7");
    divResultado.innerHTML = ''; // Limpiar resultados anteriores
    
    // 1. Filtrar palabras con más de 4 letras
    const palabrasFiltradas = datos7.filter(palabra => palabra.length > 4);
    
    // 2. Mapear a mayúsculas
    const palabrasMayusculas = palabrasFiltradas.map(palabra => palabra.toUpperCase());
    
    // 3. Crear elementos <p> para cada palabra y agregarlos
    palabrasMayusculas.forEach(palabra => {
        const pNuevo = document.createElement('p');
        pNuevo.textContent = palabra;
        divResultado.appendChild(pNuevo);
    });
}


// ----------------------------------------------------
// EJERCICIO 8: Contar vocales y cambiar tamaño
// ----------------------------------------------------
function ejercicio8() {
    const pResultado = document.getElementById("resultado8");
    const texto = pResultado.textContent.toLowerCase();
    
    // Expresión regular para encontrar vocales (a, e, i, o, u)
    const vocalesEncontradas = texto.match(/[aeiou]/g);
    const numVocales = vocalesEncontradas ? vocalesEncontradas.length : 0;
    
    pResultado.textContent = `Número de vocales en el texto: ${numVocales}`;
    
    // Cambiar el tamaño del texto desde JS (añadiendo 1px por cada vocal)
    const nuevoTamano = 16 + numVocales; // 16px es el tamaño base en el CSS
    pResultado.style.fontSize = `${nuevoTamano}px`;
    pResultado.style.color = 'red'; // Para resaltar el cambio
}


// ----------------------------------------------------
// EJERCICIO 9: Reemplazar palabra y mostrar resultado
// ----------------------------------------------------
function ejercicio9() {
    // Usar expresión regular con el flag 'g' (global) para reemplazar todas las ocurrencias
    const nuevoTexto = datos9_texto.replace(new RegExp(datos9_buscar, 'g'), datos9_reemplazar);
    
    const divContenedor = document.getElementById("contenedor9");
    
    // Crear un nuevo párrafo cada vez que se ejecuta
    const pNuevo = document.createElement('p');
    pNuevo.textContent = nuevoTexto;
    
    // Opcional: Mostrar el texto original antes del reemplazo
    if (divContenedor.childElementCount === 0) {
        const pOriginal = document.createElement('p');
        pOriginal.innerHTML = `<strong>Original:</strong> ${datos9_texto}`;
        divContenedor.appendChild(pOriginal);
    }

    divContenedor.appendChild(pNuevo);
}


// ----------------------------------------------------
// EJERCICIO 10: Ordenar, unir y alternar clase
// ----------------------------------------------------
function ejercicio10() {
    // 1. Ordenar alfabéticamente
    const arrayOrdenado = [...datos10].sort(); // Usar spread para no modificar el original
    
    // 2. Unir el array con un separador
    const resultadoUnido = arrayOrdenado.join(' - ');
    
    const divResultado = document.getElementById("resultado10");
    
    // Mostrar el resultado
    divResultado.textContent = `Resultado: ${resultadoUnido}`;
    
    // 3. Alternar una clase usando toggle
    divResultado.classList.toggle('alternar-clase');
    
    if (divResultado.classList.contains('alternar-clase')) {
        divResultado.textContent += " (Clase APLICADA)";
    } else {
        divResultado.textContent += " (Clase RETIRADA)";
    }
}