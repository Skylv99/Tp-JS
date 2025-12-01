const calculo=()=>
    {
    let numero=prompt("ingrese su numero: ")
    let res=numero*numero
    alert("su resultado es: "+res)
}

let texto=()=>
{
    let cadena=prompt("ingrese su cadena: ")
    let resultado=cadena.toUpperCase()
    alert("su cadena en mayusculas es: "+resultado)
}

let array=()=>
{
    let array=prompt("ingrese varios numeros separados por comas: ")
    let arrayNumeros=array.split(",").map(Number)
    let resultado=arrayNumeros.filter(num => num > 10)
    alert("los numeros mayores a 10 son: "+resultado)
}

let veriCadena=()=>
{
    let cadena=prompt("ingrese una cadena: ")
    let contieneHola=cadena.includes("hola")
    if (contieneHola) {
        alert("La cadena contiene 'hola'")
    } else {
        alert("La cadena no contiene 'hola'")
    }
}

let mezclarCadenas=()=>
{
    let cadena1=prompt("ingrese la primera cadena: ")
    let cadena2=prompt("ingrese la segunda cadena: ")
   concatena=cadena1.concat(" ",cadena2)
   alert("la cadena resultante es: "+concatena.toUpperCase())
}

let sumarArray=()=>
{
    let array=prompt("ingrese varios numeros separados por comas: ")
    let arrayNumeros=array.split(",").map(Number)
    let suma=arrayNumeros.reduce((acum, num) => acum + num, 0)
    alert("la suma de los numeros es: "+suma)
   
}

let filtrarTransformar=()=>
{
    let arrayPalabras=prompt("ingrese varias palabras separadas por comas: ")
    let arrayFiltrado=arrayPalabras.split(",").filter(palabra => palabra.length > 4).map(palabra => palabra.toUpperCase())
    alert("las palabras con mas de 4 letras en mayusculas son: "+arrayFiltrado)
}

let vocales=()=>
{
    let cadena=prompt("ingrese una vocal: ")
    let esVocal=cadena.toLowerCase().includes("a") || cadena.toLowerCase().includes("e") || cadena.toLowerCase().includes("i") || cadena.toLowerCase().includes("o") || cadena.toLowerCase().includes("u")
    if (esVocal) {
        alert("Es una vocal")
    } else {
        alert("No es una vocal")
    }
}

let reemplazarPalabras=()=>
{
    let cadena=prompt("ingrese una palabra: ")
    let nuevaCadena=cadena.replace(/a/gi, "@").replace(/e/gi, "3").replace(/i/gi, "1").replace(/o/gi, "0").replace(/u/gi, "ü")
    alert("la nueva cadena es: "+nuevaCadena)
}   

let ordenarAray=()=>
{
    let array=prompt("ingrese varios numeros separados por comas: ")
    let arrayNumeros=array.split(",").map(Number)
    let arrayOrdenado=arrayNumeros.sort((a, b) => a - b)
    alert("el array ordenado es: "+arrayOrdenado)
}


