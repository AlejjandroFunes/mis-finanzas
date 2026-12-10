# Mis finanzas — Guía de instalación

Tiempo total: unos 30 minutos, una sola vez. Todo es gratis y no se necesita tarjeta de crédito.

Archivos del paquete:

| Archivo | Para qué sirve |
|---|---|
| index.html | La app |
| firebase-config.js | Aquí pegas los datos de tu proyecto Firebase (paso 4) |
| manifest.webmanifest, sw.js | Hacen que la app se pueda instalar y funcione sin internet |
| icon-*.png | Ícono de la app |
| firestore.rules | Reglas de seguridad para la base de datos (paso 3) |

---

## Parte A — Firebase (tu nube de datos)

**1. Crear el proyecto**
- Entra a https://console.firebase.google.com con tu cuenta de Google.
- "Crear un proyecto" → nombre: `mis-finanzas` → desactiva Google Analytics → Crear.

**2. Activar el inicio de sesión y crear tu usuario**
- Menú izquierdo: Compilación → Authentication → Comenzar.
- Pestaña "Método de acceso" → "Correo electrónico/contraseña" → Habilitar → Guardar.
- Pestaña "Usuarios" → "Agregar usuario" → tu correo y una contraseña segura.
  (La app no permite crear cuentas: solo existe el usuario que tú agregas aquí.)

**3. Crear la base de datos**
- Compilación → Firestore Database → Crear base de datos.
- Ubicación: `nam5 (United States)` → Siguiente → "Comenzar en modo de producción" → Crear.
- Pestaña "Reglas": borra todo, pega el contenido del archivo `firestore.rules` → Publicar.

**4. Obtener la configuración**
- Ícono ⚙ (junto a "Descripción general del proyecto") → Configuración del proyecto.
- Abajo, en "Tus apps", toca el ícono web `</>` → apodo: `finanzas` → Registrar app (no marques Hosting).
- Verás un bloque `const firebaseConfig = { apiKey: "...", ... }`. Copia esos seis valores
  al archivo `firebase-config.js`, reemplazando cada `PEGA_AQUI...` (deja las comillas).

## Parte B — Publicar la app (GitHub Pages)

**5. Crear el repositorio**
- Crea una cuenta en https://github.com (si no tienes).
- Botón "New" (nuevo repositorio) → nombre: `mis-finanzas` → Public → Create repository.

**6. Subir los archivos**
- En el repositorio vacío, toca "uploading an existing file".
- Arrastra **todos los archivos** (no la carpeta) → "Commit changes".
- Si aún no pegaste la configuración, puedes abrir `firebase-config.js` en GitHub, tocar el lápiz ✎, pegarla y guardar con "Commit changes".

**7. Activar la página**
- Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save.
- En 1 o 2 minutos tu app estará en: `https://TU-USUARIO.github.io/mis-finanzas/`

> El repositorio es público, pero ahí solo está la app, nunca tus datos. Tus datos están en
> Firebase y las reglas solo te dejan verlos a ti, con tu correo y contraseña.

## Parte C — Instalar en el celular y la tablet

**8.** En Android abre la dirección en **Chrome** → inicia sesión → menú ⋮ → **"Instalar app"**
(o "Agregar a la pantalla principal"). También aparece el botón "Instalar app" en la pestaña **Año**.
Repite en la tablet y en la computadora: todos verán los mismos datos.

## Parte D — Pasar lo que ya registraste en la versión de Claude

**9.** En la versión de Claude: pestaña Año → "Respaldo (.json)".
En la app nueva: pestaña Año → "Restaurar respaldo" → elige ese archivo.

---

## Preguntas frecuentes

**¿Funciona sin internet?** Sí. Lo que registres se guarda en el teléfono y se sube solo cuando vuelvas a tener conexión.

**¿Cómo actualizo la app?** Reemplaza `index.html` en GitHub (Add file → Upload files). La app se actualiza sola la segunda vez que la abras.

**¿Olvidé la contraseña?** En la pantalla de inicio toca "Olvidé mi contraseña" y te llega un correo.

**¿Cuánto cuesta Firebase?** El plan gratuito (Spark) permite 50,000 lecturas y 20,000 escrituras al día; un uso personal ocupa una fracción mínima.

**¿Y si GitHub Pages deja de existir?** Guarda esta carpeta (por ejemplo en Google Drive). Puedes subir los mismos archivos a Netlify o Cloudflare Pages en minutos; tus datos siguen intactos en Firebase.

**Respaldo extra:** cada cierto tiempo usa "Exportar a Excel" o "Respaldo (.json)" en la pestaña Año.
