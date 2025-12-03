function calcularRatioCN() {
    // Obtener los valores de los inputs
    const carbono = parseInt(document.getElementById('carbonoInput').value);
    const nitrogeno = parseInt(document.getElementById('nitrogenoInput').value);
    const resultadoElement = document.getElementById('resultadoRatio');

    // Validar que los números sean válidos
    if (isNaN(carbono) || isNaN(nitrogeno) || carbono < 0 || nitrogeno < 0) {
        resultadoElement.textContent = "Por favor, ingresa números válidos para las partes.";
        resultadoElement.style.color = '#d32f2f'; // Rojo para error
        return;
    }

    // Si el nitrógeno es cero, el ratio es infinito o indefinido
    if (nitrogeno === 0) {
        if (carbono === 0) {
            resultadoElement.textContent = "¡Necesitas tanto materiales 'verdes' como 'marrones' para compostar!";
        } else {
            resultadoElement.textContent = "¡Necesitas más materiales 'verdes' (nitrógeno)! El ratio es demasiado alto.";
        }
        resultadoElement.style.color = '#d32f2f';
        return;
    }

    // Calcular el ratio
    const ratio = carbono / nitrogeno;

    // Mostrar el resultado y dar una recomendación
    if (ratio >= 25 && ratio <= 35) { // Un rango ligeramente más amplio para ser flexible
        resultadoElement.textContent = `Tu ratio C:N es de ${ratio.toFixed(1)}:1. ¡Excelente equilibrio para tu compost!`;
        resultadoElement.style.color = '#2e7d32'; // Verde para bueno
    } else if (ratio < 25) {
        resultadoElement.textContent = `Tu ratio C:N es de ${ratio.toFixed(1)}:1. Necesitas añadir más materiales "marrones" (ricos en carbono).`;
        resultadoElement.style.color = '#ff6f00'; // Naranja para advertencia
    } else { // ratio > 35
        resultadoElement.textContent = `Tu ratio C:N es de ${ratio.toFixed(1)}:1. Necesitas añadir más materiales "verdes" (ricos en nitrógeno).`;
        resultadoElement.style.color = '#ff6f00'; // Naranja para advertencia
    }
}