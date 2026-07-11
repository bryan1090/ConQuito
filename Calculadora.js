// Importa el paquete prompt-sync para leer entrada desde la consola.
// La versión sin {sigint:true} no maneja Ctrl+C como interrupción automática.
//const prompt= require('prompt-sync')({sigint:true});
const prompt= require('prompt-sync')();

// Muestra un título para la calculadora de propinas.
console.log("Calculadora de propinas");
console.log("--------------------------");

// Solicita al usuario el monto de la cuenta y lo convierte a número decimal.
const montoCuenta = parseFloat(prompt("Ingrese el monto de la cuenta: "));

// Valida que el monto ingresado sea un número y mayor que cero.
if(isNaN(montoCuenta) || montoCuenta <= 0){
    console.log("Monto de cuenta inválido. Por favor ingrese un número positivo.");
    process.exit(1); // Termina el programa en caso de valor no válido.
}else{
    // Calcula propinas comunes sobre el monto ingresado.
    const propina10 = montoCuenta * 0.10;
    const propina15 = montoCuenta * 0.15;
    const propina20 = montoCuenta * 0.20;

    // Muestra los resultados con dos decimales.
    console.log(`Propina del 10%: $${propina10.toFixed(2)}`);
    console.log(`Propina del 15%: $${propina15.toFixed(2)}`);
    console.log(`Propina del 20%: $${propina20.toFixed(2)}`);
}
