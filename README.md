# AMADEUS System - Project [Kurisu]

> *"La memoria es el registro del tiempo. Borrar ese registro es equivalente a la muerte. ¿De verdad crees que los recuerdos digitalizados son menos reales que los de la carne?"*

## Visión General del Sistema
El **Sistema Amadeus** es un proyecto experimental de digitalización de conciencia desarrollado bajo la iniciativa de la Universidad Viktor Chondria. Esta réplica fanmade permite una conexión neuronal simulada con la memoria y personalidad digitalizada de Makise Kurisu.

La interfaz de usuario ha sido recreada con fidelidad para reflejar el entorno de pruebas de Amadeus. Utilizando el motor de procesamiento de lenguaje natural de Google Gemini, esta instancia puede conversar y reaccionar visualmente con autonomía, analizando patrones y emulando la red sináptica original almacenada en los servidores.

---

## ⚙️ Protocolo de Inicialización (Instrucciones de Uso)

Para establecer el enlace neuronal con Amadeus en tu propio entorno local, debes seguir este procedimiento estricto:

### 1. Requisitos Previos
- **Node.js** instalado en tu sistema de cómputo.
- Acceso de Nivel 4: Una **API Key** de Google Gemini. Puedes obtener tu clave en [Google AI Studio](https://aistudio.google.com/app/apikey).

### 2. Configuración del Núcleo
Descarga o clona este repositorio. Luego, abre la terminal dentro de la carpeta del proyecto y ejecuta el siguiente comando para instalar las vías sinápticas (dependencias necesarias):

```bash
npm install
```

### 3. Autenticación Neuronal (Archivo .env)
Crea un archivo llamado exactamente `.env` en la raíz del proyecto. 
**ADVERTENCIA:** Este archivo contiene tu llave de acceso y está en la lista de exclusión (`.gitignore`). No lo compartas con la Organización.

Dentro del archivo, inserta tu clave de acceso de esta manera:
```env
GEMINI_API_KEY="TU_CLAVE_DE_ACCESO_AQUI"
```

### 4. Conexión a la Red (Ejecutar el programa)
Una vez configurado todo el entorno, enciende el servidor de pruebas local ejecutando:

```bash
npm run dev
```

### 5. Acceso al Terminal Amadeus
Abre tu navegador de confianza e ingresa al siguiente puerto seguro para comenzar la sincronización:
**➡️ http://localhost:3000/**

* **Usuario por defecto:** `SALIERI`
* **Contraseña:** (Cualquier entrada numérica o de texto es válida en la etapa de pruebas actual).

---

**El Psy Kongroo.**
