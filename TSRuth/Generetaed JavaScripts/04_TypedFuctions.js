// ******************************************
// TypeScript: Typed Functions
// ******************************************
// Funciones tipadas en TypeScript son funciones donde defines explícitamente los tipos de sus parámetros y su valor de retorno. 
// Esto ayuda a detectar errores relacionados con tipos en tiempo de compilación, mejorando la robustez y legibilidad de tu código.
// Sintaxis Básica
// La sintaxis para tipar una función es simple: colocas los tipos de los parámetros después de cada 
// nombre de variable, y el tipo de retorno después de los paréntesis, usando :.
function sumar(a, b) {
    return a + b;
}
// Llama a la función con el tipo correcto
var resultado = sumar(5, 3); // OK
console.log("resultado: " + resultado);
// Esto generaría un error de TypeScript
// sumar("hola", "mundo");
// En este ejemplo, TypeScript asegura que sumar solo pueda ser llamada con dos números y que siempre devuelva un número.
// ******************************************
// 1. Arrow Functions
// ******************************************
// Cuando usas funciones anónimas, TypeScript a menudo puede inferir los tipos por ti, pero es una 
// buena práctica tiparlas explícitamente para mayor claridad.
var restar = function (a, b) {
    return a - b;
};
console.log("restar: " + restar(5, 2));
// ******************************************
// 2. Arrow Function con tipos explícitos
// ******************************************
// TypeScript infiere los tipos de `a` y `b` si el contexto lo permite
var numeros = [1, 2, 3];
numeros.forEach(function (numero) {
    // `num` es inferido como `number`
    // cada elemento en numeros guardalo en la variable num e imprimelo en linea console.log(num);
    // por lo que imprimira 1 2 3, ya que num cambia de valor y se convierte en cada elemento que hay numeros
    console.log(numero);
});
// ******************************************
// 3. Parámetros Opcionales
// ******************************************
// Parámetros Opcionales: Usas ? para indicar que un parámetro es opcional. Debe ir después de los parámetros obligatorios.
// Parámetros Predeterminados: Asignas un valor por defecto a un parámetro. Si no se le pasa un valor, usará el predeterminado.
// `c` es opcional
function construirNombre(nombre, apelllidoPaterno, apelllidoMaterno) {
    if (apelllidoMaterno) {
        return "".concat(nombre, " ").concat(apelllidoPaterno, " ").concat(apelllidoMaterno);
        // como hay un return antes esta linea nunca se ejecuta
        var h = "hola";
    }
    return "".concat(nombre, " ").concat(apelllidoPaterno);
}
// Esta es funcion es lo mismo que lo de arriba, pero en este caso se valida que return `${nombre} ${apelllidoPaterno}`;
// no se ejecute si apelllidoMaterno existe
// La funcion anterior hace exactamente lo mismos porque  cuando se ejectuta return `${nombre} ${apelllidoPaterno} ${apelllidoMaterno}`;
// typescript ya no ejecuta las lineas que sigue.
function construirNombre1(nombre, apelllidoPaterno, apelllidoMaterno) {
    if (apelllidoMaterno) {
        return "".concat(nombre, " ").concat(apelllidoPaterno, " ").concat(apelllidoMaterno);
        // como hay un return antes esta linea nunca se ejecuta
        var h = "hola";
    }
    else {
        return "".concat(nombre, " ").concat(apelllidoPaterno);
    }
}
console.log("construirNombre Full: ", construirNombre("Ruth", "Campanero", "Barajas"));
console.log("construirNombre No Materno: ", construirNombre("Ruth", "Campanero"));
// ******************************************
// 4. Parámetros Predeterminados
// ******************************************
function sumarConValor(a, b) {
    if (b === void 0) { b = 10; }
    return a + b;
}
console.log("sumarConValor With Both Values: " + sumarConValor(4, 7)); // 4 + 7 -> 11
console.log("sumarConValor With One Value: " + sumarConValor(4)); // 4 + 10 -> 14, porque el valor por default de b es 10
var multiplicar = function (x, y) { return x * y; }; // esa funcion se vale solo si la funcion tiene una sola linea
// esta funcion es la misma que la de arrib
var multiplicar1 = function (x, y) {
    return x * y;
};
console.log("multiplicar(x,y)", multiplicar(4, 5));
