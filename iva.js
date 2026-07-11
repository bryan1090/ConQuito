// Importar la librería prompt-sync para poder recibir datos por consola
// Nota: Requiere haber ejecutado antes: npm install prompt-sync
const prompt = require('prompt-sync')();

// Declaración de la constante para el porcentaje del IVA (15%)
const PORCENTAJE_IVA = 0.15;

// Capturar el valor de la compra desde la consola
// Se utiliza una variable 'let' para almacenar el valor base de la compra
let valorCompra = prompt('Ingrese el valor de la compra: ');

// Convertir el texto ingresado a un número flotante (decimal)
valorCompra = parseFloat(valorCompra);

// Validar que el usuario haya ingresado un número válido y mayor a cero
if (isNaN(valorCompra) || valorCompra <= 0) {
    console.log('Por favor, ingrese un valor de compra válido.');
} else {
    // Calcular el valor correspondiente al IVA
    const valorIva = valorCompra * PORCENTAJE_IVA;

    // Calcular el valor total sumando el valor base y el IVA
    const valorTotal = valorCompra + valorIva;

    // Mostrar los resultados detallados en la consola
    console.log('\n--- Resumen de la Compra ---');
    console.log(`Valor de la compra: $${valorCompra.toFixed(2)}`);
    console.log(`IVA (15%):           $${valorIva.toFixed(2)}`);
    console.log(`Valor Total:        $${valorTotal.toFixed(2)}`);
}