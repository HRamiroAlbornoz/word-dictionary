# 📖 Diccionario con IA

Una aplicación web que define palabras usando inteligencia artificial a través de la API de Gemini.

## ¿Qué hace esta aplicación?

El usuario escribe una palabra, hace clic en el botón "Definir" (o presiona Enter) y recibe una definición clara y concisa generada por IA en español.

## Tecnologías utilizadas

- **Frontend:** HTML, CSS y JavaScript
- **Backend:** Serverless Function (Vercel)
- **IA:** Google Gemini 2.5 Flash (via `@google/generative-ai`)
- **Deploy:** Vercel

## Estructura del proyecto

```
word-dictionary/
│
├── api/
│   └── define.js     # Serverless function que llama a la API de Gemini
├── .gitignore         # Archivos excluidos de Git
├── package.json       # Dependencias del proyecto
├── index.html         # Estructura de la página
├── styles.css         # Estilos de la página
└── app.js             # Lógica del frontend
```

## Cómo funciona

```
Navegador          Servidor           Gemini
(público)          (privado)          (externo)
    │                  │                  │
    │── POST word ─────>│                  │
    │                  │── prompt ────────>│
    │                  │<─ definición ─────│
    │<─ JSON ──────────│                  │
    │                  │                  │
  Nunca ve          Guarda la
  la API key        API key
```

El frontend **nunca** tiene acceso a la API key. Todo pasa por el backend, que actúa como intermediario seguro.

## Instalación y uso local

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/word-dictionary.git
cd word-dictionary
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la API key

Crear un archivo `.env` en la raíz del proyecto:

```
GEMINI_API_KEY=tu_api_key_aqui
```

Podés obtener una API key gratuita en [https://aistudio.google.com](https://aistudio.google.com).

### 4. Iniciar el servidor local

```bash
vercel dev
```

### 5. Abrir en el navegador

```
http://localhost:3000
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| `GEMINI_API_KEY` | API key de Google Gemini |

## Seguridad

- La API key se guarda en el archivo `.env` que **nunca se sube a Git**
- El frontend no tiene acceso a ninguna credencial
- La API key solo es accesible desde la serverless function en el servidor

## Archivos que NO se suben a Git

```
node_modules/
.env
.vercel/
```