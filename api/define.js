// Importamos el SDK de Gemini que instalamos en la Parte 1
import { GoogleGenerativeAI } from '@google/generative-ai';

// Esta es la función que Vercel ejecuta cuando el frontend llama a /api/define
export default async function handler(req, res) {

    // Solo aceptamos peticiones POST, si llega otro tipo respondemos con error
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    try {
        // Extraemos la palabra que mandó el frontend
        const { word } = req.body;

        // Si no llegó ninguna palabra, respondemos con error
        if (!word || word.trim().length === 0) {
            return res.status(400).json({
                error: 'Debes proporcionar una palabra'
            });
        }

        // Inicializamos Gemini con la API key que está en el archivo .env
        // process.env lee las variables de entorno del servidor, nunca del navegador
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        // Elegimos el modelo que vamos a usar
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash'
        });

        // Este es el mensaje que le mandamos a Gemini
        // Cuanto más claro y específico es el prompt, mejor es la respuesta
        const prompt = `Define la palabra "${word}" en español de forma clara y concisa. Dame solo la definición en máximo 2 oraciones, sin incluir la palabra misma al inicio. Si la palabra no existe o está mal escrita, indica que no se encontró una definición válida.`;

        // Le mandamos el prompt a Gemini y esperamos la respuesta
        const result = await model.generateContent(prompt);
        const response = await result.response;

        // Extraemos el texto de la respuesta y eliminamos espacios sobrantes
        const definition = response.text().trim();

        // Respondemos al frontend con la palabra y su definición
        return res.status(200).json({
            word: word,
            definition: definition
        });

    } catch (error) {
        // Si algo falla, lo registramos en la terminal y respondemos con error
        console.error('Error llamando a Gemini:', error);
        return res.status(500).json({
            error: 'Error al obtener la definición'
        });
    }
}