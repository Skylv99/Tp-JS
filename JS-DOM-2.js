const calcularCuadrado = (numero) => numero * numero;

function ejercicio1() {
    const inputNum = document.getElementById("num1").value;
    const num = parseInt(inputNum);
    
    if (!isNaN(num)) {
        const resultado = calcularCuadrado(num);
        document.getElementById("resultado1").textContent = "El cuadrado de " + num + " es: " + resultado;
    } else {
        document.getElementById("resultado1").textContent = "Por favor, introduce un número válido.";
    }
}
//Ejercicio 2
const c = () => {
        const v = document.getElementById("t").value; 
        const m = v.toUpperCase();
        document.getElementById("r2").innerHTML = `<strong>${m}</strong>`;
        };

//Ejercicio 3
 const l = () => {
         const v = document.getElementById("a").value;
            
        const arr = v.split(',')
                 .map(s => parseInt(s.trim()))
                 .filter(n => !isNaN(n));

        const p = arr.filter(n => n % 2 === 0);

        const d = document.getElementById("r3");
        d.innerHTML = ''; 

        if (p.length === 0) {
            d.innerHTML = 'NADA';
          return;
          }

        p.forEach(numero => {
            const s = document.createElement('span'); 
            s.textContent = numero;
            s.style.display = 'inline-block';
            s.style.margin = '5px';
            s.style.backgroundColor = '#ccc';
            d.appendChild(s); 
    });
};

function ejercicio4() {
    const texto = document.getElementById("texto4").value;
    const palabra = document.getElementById("palabra4").value;
    const divResultado = document.getElementById("resultado4");
    divResultado.textContent = `Buscando '${palabra}' en '${texto}'...`;
    divResultado.classList.remove('fondo-rojo', 'fondo-verde');

    if (texto.includes(palabra)) {
        divResultado.classList.add('fondo-verde');
        divResultado.textContent += " -> Palabra encontrada";
    } else {
        divResultado.classList.add('fondo-rojo');
        divResultado.textContent += " -> ¡Esta palabra no está!";
    }
}

function ejercicio5() {
    const cadena1 = document.getElementById("cadena5_1").value;
    const cadena2 = document.getElementById("cadena5_2").value;
    const cadenaUnida = cadena1 + " " + cadena2;
    const resultadoMayusculas = cadenaUnida.toUpperCase();
    const pResultado = document.getElementById("resultado5");
    pResultado.textContent = resultadoMayusculas;
    pResultado.classList.add("resaltado");
}

function ejercicio6() {
    const inputTexto = document.getElementById("input6").value;
    const datosArray = inputTexto.split(',').map(str => parseInt(str.trim())).filter(num => !isNaN(num));
    const suma = datosArray.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
    const divResultado = document.getElementById("resultado6");
    divResultado.innerHTML = `Array: [${datosArray.join(', ')}]<br>La suma total es: <strong>${suma}</strong>`;
}

function ejercicio7() {
    const inputTexto = document.getElementById("input7").value;
    const datosArray = inputTexto.split(',').map(str => str.trim());
    const divResultado = document.getElementById("resultado7");
    divResultado.innerHTML = ''; 
    const palabrasFiltradas = datosArray.filter(palabra => palabra.length > 4);
    const palabrasMayusculas = palabrasFiltradas.map(palabra => palabra.toUpperCase());
    const pHeader = document.createElement('p');
    pHeader.innerHTML = `<strong>Palabras originales:</strong> ${datosArray.join(', ')}`;
    divResultado.appendChild(pHeader);

    palabrasMayusculas.forEach(palabra => {
        const pNuevo = document.createElement('p');
        pNuevo.textContent = `Filtrada y en MAYÚSCULAS: ${palabra}`;
        divResultado.appendChild(pNuevo);
    });
}

function ejercicio8() {
    const textoInput = document.getElementById("input8").value;
    const pResultado = document.getElementById("resultado8");
    pResultado.textContent = textoInput;     
    const texto = pResultado.textContent.toLowerCase();
    const vocalesEncontradas = texto.match(/[aeiouáéíóú]/g);
    const numVocales = vocalesEncontradas ? vocalesEncontradas.length : 0;
    pResultado.textContent = `"${textoInput}" tiene ${numVocales} vocales.`;
    const nuevoTamano = 16 + numVocales; 
    pResultado.style.fontSize = `${nuevoTamano}px`;
    pResultado.style.color = 'darkgreen'; 
}

function ejercicio9() {
    const textoOriginal = document.getElementById("texto9").value;
    const buscar = document.getElementById("buscar9").value;
    const reemplazar = document.getElementById("reemplazar9").value;
    const nuevoTexto = textoOriginal.replace(new RegExp(buscar, 'g'), reemplazar);
    const divContenedor = document.getElementById("contenedor9");
    const pNuevo = document.createElement('p');
   pNuevo.textContent = `Resultado: ${nuevoTexto}`;
     divContenedor.appendChild(pNuevo);
}

function ejercicio10() {
    const inputTexto = document.getElementById("input10").value;
    const datosArray = inputTexto.split(',').map(str => str.trim()).filter(str => str.length > 0);
    
    const arrayOrdenado = datosArray.sort(); 
    
    const resultadoUnido = arrayOrdenado.join(' - ');
    
    const divResultado = document.getElementById("resultado10");
    
    divResultado.textContent = `Array original: [${datosArray.join(', ')}] Ordenado y Unido:` + resultadoUnido;
    
     divResultado.classList.toggle('alternar-clase');

}