// Agarramos los 3 elementos del HTML que vamos a usar
const input = document.getElementById('word-input');
const button = document.getElementById('define-btn');
const output = document.getElementById('definition-output');

// Esta función se encarga de hablar con nuestra serverless function
async function getDefinition(word) {

    // Hacemos un pedido POST a /api/define enviando la palabra
    const response = await fetch('/api/define', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' // Le avisamos que mandamos JSON
        },
        body: JSON.stringify({ word: word }) // Convertimos la palabra a JSON
    });

    const data = await response.json(); // Convertimos la respuesta a JSON

    // Si el servidor respondió con error, lanzamos una excepción
    if (!response.ok) {
        throw new Error(data.error || 'Error al obtener definición');
    }

    return data; // Devolvemos los datos si todo salió bien
}

// Esto se ejecuta cuando el usuario hace clic en el botón
button.addEventListener('click', async () => {
    const word = input.value.trim(); // Leemos lo que escribió el usuario

    // Si el campo está vacío, mostramos error y paramos
    if (!word) {
        output.textContent = 'Por favor, escribe una palabra.';
        output.className = 'error';
        return;
    }

    // Deshabilitamos el botón y el input mientras esperamos
    // Esto evita que el usuario haga clic varias veces seguidas
    button.disabled = true;
    input.disabled = true;
    output.textContent = 'Buscando definición...';
    output.className = 'loading';

    try {
        // Llamamos a la función que habla con el backend
        const result = await getDefinition(word);
        // Mostramos la definición formateada
        output.textContent = `${result.word}: ${result.definition}`;
        output.className = '';
    } catch (error) {
        // Si algo salió mal, mostramos el error en rojo
        output.textContent = `Error: ${error.message}`;
        output.className = 'error';
    } finally {
        // Esto se ejecuta SIEMPRE, haya error o no
        // Volvemos a habilitar el botón y el input
        button.disabled = false;
        input.disabled = false;
        input.focus(); // Ponemos el cursor en el input para buscar otra palabra
    }
});

// Si el usuario presiona Enter, es como si hiciera clic en el botón
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        button.click();
    }
});