//1. Contar caracteres de una palabra
//o /1. Contar caracteres de una palabra
//o Entrada: "Manzana"
//o Salida: "La palabra tiene 7 letras."//Bloque 1: Ejercicios con Cadenas
function contarcaracteres (palabra){
    let cantidad = palabra.length;
    console.log ("La palabra tiene" + cantidad + "letras.");
}
contarcaracteres("manzana");


//Contar apariciones de una letra específica
//o Entrada: "Me encanta el café"
//o Salida: "La letra 'e' aparece 4 veces."
function apariciondeunaletra (frase, letra){
    let contador = 0;
    for (let i =0; i < frase.length; i++){
        if (frase [i].toLowerCase() === letra.toLowerCase()){
            contador++;
        }
    }
    console.log ("La letra" + letra + "aparece" + contador + "veces");
}
apariciondeunaletra ("me gusta el cafe", "e");


// Invertir un texto
//o Entrada: "Quito"
//o Salida: "otiuQ"
function invertirtexto (texto){
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    console.log(invertido);
}
invertirtexto ("Quito");


//Comparar longitudes de cadenas
//o Entrada: "García", "Pérez"
//o Salida: "El apellido 'García' tiene más letras."
function longitudesdecadena(cadena1,cadena2){
    let longitud1 = cadena1.length;
    let longitud2 = cadena2.length;


    if (longitud1 > longitud2){
        console.log("El apellido" + cadena1 + "tiene mas letras");
    } else if (longitud1 > longitud2){
        console.log ("El apellido" + cadena2 + "tiene mas letras");
    } else {
        console.log ("Ambos apellidos tienen la misma cantidad de letras");
    }
}
longitudesdecadena ("GARCIA", "MURILLO");


//Iniciales de un nombre completo
//o Entrada: "Ana María Torres"
//o Salida: "A.M.T."
function obteneriniciales(ncompletos){
    let palabras = ncompletos.split (" ");
    let iniciales = "";
    for (let i = 0; i < palabras.length; i++){
        if (palabras[i].length > 0 ){
            iniciales += palabras[i][0].toUpperCase() + ".";
        }
    }
    console.log(iniciales);
}
obteneriniciales ("Ana Maria Torres");


//. Reemplazo de caracteres
//o Entrada: "Programador"
//o Salida: "Pr#gramad#r"
function reemplazarcaracteres(texto, Cbuscado, Cnuevo){
    let resultado = "";
    for (let i = 0; i < texto.length; i++){
        if (texto[i] === Cbuscado){
            resultado += Cnuevo;
        } else {
            resultado += texto[i];
        }
    }
    console.log(resultado);
}
reemplazarcaracteres ("programador", "o", "#");


//. Palabra palíndroma
//o Entrada: "radar"
//o Salida: "La palabra 'radar' es un palíndromo."
function esPalindromo(palabra) {
    let invertida = "";
    for (let i = palabra.length - 1; i >= 0; i--) {
        invertida += palabra[i];
    }
    if (palabra.toLowerCase() === invertida.toLowerCase()) {
        console.log("La palabra '" + palabra + "' es un palíndromo.");
    } else {
        console.log("La palabra '" + palabra + "' no es un palíndromo.");
    }
}
esPalindromo("radar");


//Frase con mayor cantidad de caracteres
//o Entrada: "Me gusta el fútbol", "Prefiero el baloncesto"
//o Salida: "La frase 'Prefiero el baloncesto' tiene más
//caracteres."
function fraseMasLarga(frase1, frase2) {
    let longitud1 = frase1.length;
    let longitud2 = frase2.length;
    if (longitud1 > longitud2) {
        console.log("La frase '" + frase1 + "' tiene más caracteres.");
    } else if (longitud2 > longitud1) {
        console.log("La frase '" + frase2 + "' tiene más caracteres.");
    } else {
        console.log("Ambas frases tienen la misma cantidad de caracteres.");
    }
}
fraseMasLarga("Me gusta el fútbol", "Prefiero el baloncesto");


//Contar apariciones de un carácter elegido
//o Entrada: Texto "Examen de programación", carácter "m"
//o Salida: "La letra 'm' aparece 3 veces.
function contarCaracter(texto, caracter) {
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i].toLowerCase() === caracter.toLowerCase()) {
            contador++;
        }
    }
    console.log("La letra '" + caracter + "' aparece " + contador + " veces.");
}
contarCaracter("Examen de programación", "m");


//.Dividir oración en palabras
//• Entrada: "Me gusta aprender programación"
//• Salida:
//o Me
//o gusta
//o aprender
//o programación
function dividirOracion(oracion) {
    let palabras = oracion.split(" ");
    for (let i = 0; i < palabras.length; i++) {
        console.log(palabras[i]);
    }
}
dividirOracion("Me gusta aprender programación");


Entrada: "Manzana"
//o Salida: "La palabra tiene 7 letras."//Bloque 1: Ejercicios con Cadenas
function contarcaracteres (palabra){
    let cantidad = palabra.length;
    console.log ("La palabra tiene" + cantidad + "letras.");
}
contarcaracteres("manzana");


//Contar apariciones de una letra específica
//o Entrada: "Me encanta el café"
//o Salida: "La letra 'e' aparece 4 veces."
function apariciondeunaletra (frase, letra){
    let contador = 0;
    for (let i =0; i < frase.length; i++){
        if (frase [i].toLowerCase() === letra.toLowerCase()){
            contador++;
        }
    }
    console.log ("La letra" + letra + "aparece" + contador + "veces");
}
apariciondeunaletra ("me gusta el cafe", "e");


// Invertir un texto
//o Entrada: "Quito"
//o Salida: "otiuQ"
function invertirtexto (texto){
    let invertido = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        invertido += texto[i];
    }
    console.log(invertido);
}
invertirtexto ("Quito");


//Comparar longitudes de cadenas
//o Entrada: "García", "Pérez"
//o Salida: "El apellido 'García' tiene más letras."
function longitudesdecadena(cadena1,cadena2){
    let longitud1 = cadena1.length;
    let longitud2 = cadena2.length;


    if (longitud1 > longitud2){
        console.log("El apellido" + cadena1 + "tiene mas letras");
    } else if (longitud1 > longitud2){
        console.log ("El apellido" + cadena2 + "tiene mas letras");
    } else {
        console.log ("Ambos apellidos tienen la misma cantidad de letras");
    }
}
longitudesdecadena ("GARCIA", "MURILLO");


//Iniciales de un nombre completo
//o Entrada: "Ana María Torres"
//o Salida: "A.M.T."
function obteneriniciales(ncompletos){
    let palabras = ncompletos.split (" ");
    let iniciales = "";
    for (let i = 0; i < palabras.length; i++){
        if (palabras[i].length > 0 ){
            iniciales += palabras[i][0].toUpperCase() + ".";
        }
    }
    console.log(iniciales);
}
obteneriniciales ("Ana Maria Torres");


//. Reemplazo de caracteres
//o Entrada: "Programador"
//o Salida: "Pr#gramad#r"
function reemplazarcaracteres(texto, Cbuscado, Cnuevo){
    let resultado = "";
    for (let i = 0; i < texto.length; i++){
        if (texto[i] === Cbuscado){
            resultado += Cnuevo;
        } else {
            resultado += texto[i];
        }
    }
    console.log(resultado);
}
reemplazarcaracteres ("programador", "o", "#");


//. Palabra palíndroma
//o Entrada: "radar"
//o Salida: "La palabra 'radar' es un palíndromo."
function esPalindromo(palabra) {
    let invertida = "";
    for (let i = palabra.length - 1; i >= 0; i--) {
        invertida += palabra[i];
    }
    if (palabra.toLowerCase() === invertida.toLowerCase()) {
        console.log("La palabra '" + palabra + "' es un palíndromo.");
    } else {
        console.log("La palabra '" + palabra + "' no es un palíndromo.");
    }
}
esPalindromo("radar");


//Frase con mayor cantidad de caracteres
//o Entrada: "Me gusta el fútbol", "Prefiero el baloncesto"
//o Salida: "La frase 'Prefiero el baloncesto' tiene más
//caracteres."
function fraseMasLarga(frase1, frase2) {
    let longitud1 = frase1.length;
    let longitud2 = frase2.length;
    if (longitud1 > longitud2) {
        console.log("La frase '" + frase1 + "' tiene más caracteres.");
    } else if (longitud2 > longitud1) {
        console.log("La frase '" + frase2 + "' tiene más caracteres.");
    } else {
        console.log("Ambas frases tienen la misma cantidad de caracteres.");
    }
}
fraseMasLarga("Me gusta el fútbol", "Prefiero el baloncesto");


//Contar apariciones de un carácter elegido
//o Entrada: Texto "Examen de programación", carácter "m"
//o Salida: "La letra 'm' aparece 3 veces.
function contarCaracter(texto, caracter) {
    let contador = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i].toLowerCase() === caracter.toLowerCase()) {
            contador++;
        }
    }
    console.log("La letra '" + caracter + "' aparece " + contador + " veces.");
}
contarCaracter("Examen de programación", "m");


//.Dividir oración en palabras
//• Entrada: "Me gusta aprender programación"
//• Salida:
//o Me
//o gusta
//o aprender
//o programación
function dividirOracion(oracion) {
    let palabras = oracion.split(" ");
    for (let i = 0; i < palabras.length; i++) {
        console.log(palabras[i]);
    }
}
dividirOracion("Me gusta aprender programación");

//BLOQUE B
// 1. Contar caracteres de varias palabras
function contarCaracteres(palabras) {
    for (let i = 0; i < palabras.length; i++) {
        let cantidad = palabras[i].length;
        console.log("La palabra '" + palabras[i] + "' tiene " + cantidad + " letras.");
    }
}
contarCaracteres(["Manzana", "Pera", "Uva"]);

// 2. Contar apariciones de una letra específica en varias frases
function aparicionDeUnaLetra(frases, letra) {
    for (let i = 0; i < frases.length; i++) {
        let contador = 0;
        for (let j = 0; j < frases[i].length; j++) {
            if (frases[i][j].toLowerCase() === letra.toLowerCase()) {
                contador++;
            }
        }
        console.log("En '" + frases[i] + "' la letra '" + letra + "' aparece " + contador + " veces.");
    }
}
aparicionDeUnaLetra(["Me gusta el café", "Tengo energía"], "e");

// 3. Invertir varios textos
function invertirTextos(textos) {
    for (let i = 0; i < textos.length; i++) {
        let invertido = "";
        for (let j = textos[i].length - 1; j >= 0; j--) {
            invertido += textos[i][j];
        }
        console.log("Original: " + textos[i] + " | Invertido: " + invertido);
    }
}
invertirTextos(["Quito", "Hola"]);

// 4. Comparar longitudes de varias parejas de cadenas
function longitudesDeCadenas(pares) {
    for (let i = 0; i < pares.length; i++) {
        let cadena1 = pares[i][0];
        let cadena2 = pares[i][1];
        let longitud1 = cadena1.length;
        let longitud2 = cadena2.length;

        if (longitud1 > longitud2) {
            console.log("El apellido '" + cadena1 + "' tiene más letras.");
        } else if (longitud2 > longitud1) {
            console.log("El apellido '" + cadena2 + "' tiene más letras.");
        } else {
            console.log("Ambos apellidos tienen la misma cantidad de letras.");
        }
    }
}
longitudesDeCadenas([["García", "Pérez"], ["Murillo", "Lopez"]]);

// 5. Iniciales de varios nombres completos
function obtenerInicialesVarios(nombres) {
    for (let i = 0; i < nombres.length; i++) {
        let palabras = nombres[i].split(" ");
        let iniciales = "";
        for (let j = 0; j < palabras.length; j++) {
            if (palabras[j].length > 0) {
                iniciales += palabras[j][0].toUpperCase() + ".";
            }
        }
        console.log("Nombre: " + nombres[i] + " | Iniciales: " + iniciales);
    }
}
obtenerInicialesVarios(["Ana María Torres", "Juan Carlos Pérez"]);

// 6. Reemplazo de caracteres en varias palabras
function reemplazarCaracteresVarios(palabras, Cbuscado, Cnuevo) {
    for (let i = 0; i < palabras.length; i++) {
        let resultado = "";
        for (let j = 0; j < palabras[i].length; j++) {
            if (palabras[i][j] === Cbuscado) {
                resultado += Cnuevo;
            } else {
                resultado += palabras[i][j];
            }
        }
        console.log("Original: " + palabras[i] + " | Reemplazo: " + resultado);
    }
}
reemplazarCaracteresVarios(["programador", "javascript"], "o", "#");

// 7. Verificar varias palabras palíndromas
function esPalindromoVarios(palabras) {
    for (let i = 0; i < palabras.length; i++) {
        let invertida = "";
        for (let j = palabras[i].length - 1; j >= 0; j--) {
            invertida += palabras[i][j];
        }
        if (palabras[i].toLowerCase() === invertida.toLowerCase()) {
            console.log("La palabra '" + palabras[i] + "' es un palíndromo.");
        } else {
            console.log("La palabra '" + palabras[i] + "' no es un palíndromo.");
        }
    }
}
esPalindromoVarios(["radar", "casa"]);

// 8. Frase con mayor cantidad de caracteres en un arreglo
function fraseMasLargaVarios(frases) {
    let mayor = frases[0];
    for (let i = 1; i < frases.length; i++) {
        if (frases[i].length > mayor.length) {
            mayor = frases[i];
        }
    }
    console.log("La frase '" + mayor + "' tiene más caracteres (" + mayor.length + ").");
}
fraseMasLargaVarios(["Me gusta el fútbol", "Prefiero el baloncesto", "Otra frase más larga"]);

// 9. Contar apariciones de un carácter elegido en varias frases
function contarCaracterVarios(frases, caracter) {
    for (let i = 0; i < frases.length; i++) {
        let contador = 0;
        for (let j = 0; j < frases[i].length; j++) {
            if (frases[i][j].toLowerCase() === caracter.toLowerCase()) {
                contador++;
            }
        }
        console.log("En '" + frases[i] + "' la letra '" + caracter + "' aparece " + contador + " veces.");
    }
}
contarCaracterVarios(["Examen de programación", "Matemáticas"], "m");

// 10. Dividir varias oraciones en palabras
function dividirOraciones(oraciones) {
    for (let i = 0; i < oraciones.length; i++) {
        let palabras = oraciones[i].split(" ");
        console.log("Oración: '" + oraciones[i] + "' se divide en:");
        for (let j = 0; j < palabras.length; j++) {
            console.log(" - " + palabras[j]);
        }
    }
}
dividirOraciones(["Me gusta aprender programación", "Estudio JavaScript"]);

//BLOQUE C
//17.Calcular el promedio de 5 números
let n1 = 5;
let n2 = 7;
let n3 = 9;
let n4 = 3;
let n5 = 6;
let promedio = (n1 + n2 + n3 + n4 + n5) / 5;
console.log("Promedio = " + promedio);

//18.Contar cuántos de 5 números son impares.
let num1 = 2;
let num2 = 5;
let num3 = 7;
let num4 = 8;
let num5 = 10;
let impares = (num1 % 2) + (num2 % 2) + (num3 % 2) + (num4 % 2) + (num5 % 2);
console.log("Cantidad de impares = " + impares);

// 19.Leer 5 edades y contar cuántos son mayores de edad.
let edad1 = 15;
let edad2 = 22;
let edad3 = 18;
let edad4 = 30;
let edad5 = 12;
let mayores = (edad1 >=18) + (edad2 >=18) + (edad3 >=18) + (edad4 >=18) + (edad5 >=18);
console.log("Mayores de edad: " + mayores);

//20.Buscar un valor en 4 números
let nu1 = 4;
let nu2 = 8;
let nu3 = 15;
let nu4 = 23;
let valor = 15;
if (nu1 === valor || nu2 === valor || nu3 === valor || nu4 === valor) {
    console.log("El valor " + valor + " existe.");
} else {
    console.log("El valor " + valor + " no existe.");
}

// 21.Concatenar 3 palabras.
let pal1 = "Me";
let pal2 = "gusta";
let pal3 = "programar";
let frase = pal1 + " " + pal2 + " " + pal3;
console.log(frase);

// 22.Calcular el cubo de 3 números.
let nm1 = 2;
let nm2 = 3;
let nm3 = 4;
var cubo1 = nm1 ** 3;
var cubo2 = nm2 ** 3;
var cubo3 = nm3 ** 3;
console.log(cubo1 + ", " + cubo2 + ", " + cubo3);

// 23.Mostrar tabla de multiplicar de un número.
let numero = 5;
for (let i = 1; i <= 10; i++) {
    let resultado = numero * i;
    console.log(resultado);
}

// 24.Calcular factorial de un número.
let numeros = 4;
let factorial = 1;
for (let i = 1; i <= numeros; i++) {
    factorial *= i;
}
console.log(factorial);

//25.Leer 4 números y mostrar los que sean pares.
let dig1 = 10;
let dig2 = 8;
let dig3 = 11;
let dig4 = 14;
let salida = (dig1 % 2 === 0) + (dig2 % 2 === 0) + (dig3 % 2 === 0) + (dig4 % 2===0) + ", ";
if (salida !== "") salida = salida.slice(0, -2);
console.log(salida);

//26.Sumar 2 grupos de 3 números.
let a1 = 2, a2 = 4, a3 = 6;
let b1 = 1, b2 = 3, b3 = 5;
let c1 = a1 + b1;
let c2 = a2 + b2;
let c3 = a3 + b3;
console.log("C = (" + c1 + ", " + c2 + ", " + c3 + ")");

//BLOQUE D
//1
function promedio(numeros) {
    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        suma += numeros[i];
    }
    console.log("Promedio = " + (suma / numeros.length));
}
promedio([5, 7, 9, 3, 6]);

//2
function contarImpares(numeros) {
    let impares = 0;
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 !== 0) {
            impares++;
        }
    }
    console.log("Cantidad de impares = " + impares);
}
contarImpares([2, 5, 7, 8, 10]);

//3
function mayoresEdad(edades) {
    let mayores = 0;
    for (let i = 0; i < edades.length; i++) {
        if (edades[i] >= 18) {
            mayores++;
        }
    }
    console.log("Mayores de edad: " + mayores);
}
mayoresEdad([15, 22, 18, 30, 12]);

//4
function buscarValor(numeros, valor) {
    if (numeros.includes(valor)) {
        console.log("El valor " + valor + " existe.");
    } else {
        console.log("El valor " + valor + " no existe.");
    }
}
buscarValor([4, 8, 15, 23], 15);

//5
function concatenarPalabras(palabras) {
    let frase = palabras.join(" ");
    console.log(frase);
}
concatenarPalabras(["Me", "gusta", "programar"]);

//6
function cubos(numeros) {
    for (let i = 0; i < numeros.length; i++) {
        console.log(numeros[i] ** 3);
    }
}
cubos([2, 3, 4]);

//7
function tablaMultiplicar(numero) {
    for (let i = 1; i <= 10; i++) {
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}
tablaMultiplicar(5);

//8
function factorial(num) {
    let resultado = 1;
    for (let i = 1; i <= num; i++) {
        resultado *= i;
    }
    console.log("Factorial de " + num + " = " + resultado);
}
factorial(4);

//9
function mostrarPares(numeros) {
    let pares = [];
    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            pares.push(numeros[i]);
        }
    }
    console.log("Números pares: " + pares.join(", "));
}
mostrarPares([10, 8, 11, 14]);

//10
function sumarGrupos(grupoA, grupoB) {
    let resultado = [];
    for (let i = 0; i < grupoA.length; i++) {
        resultado.push(grupoA[i] + grupoB[i]);
    }
    console.log("C = (" + resultado.join(", ") + ")");
}
sumarGrupos([2, 4, 6], [1, 3, 5]);
