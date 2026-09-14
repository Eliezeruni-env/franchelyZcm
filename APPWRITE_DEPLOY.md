# 🚀 Guía de Despliegue en Appwrite Sites (Static Hosting)

Este proyecto está 100% preparado y optimizado para ser desplegado en **Appwrite Sites** como un sitio web estático.

---

## Opción 1: Despliegue mediante el CLI de Appwrite (Recomendado)

### 1. Instalar el CLI de Appwrite (si no lo tienes instalado)
```bash
npm install -g appwrite-cli
```

### 2. Iniciar sesión en tu cuenta de Appwrite
```bash
appwrite login
```
Te pedirá tu correo y contraseña de tu instancia de Appwrite (Appwrite Cloud o Self-Hosted).

### 3. Vincular tu proyecto
```bash
appwrite init project
```
Selecciona tu proyecto existente o crea uno nuevo con el nombre `franchelyzcm`.

### 4. Desplegar el sitio
```bash
appwrite deploy site
```
Appwrite subirá todos los archivos estáticos (`index.html`, `styles.css`, `script.js`, `translations.js`, carpeta `assets/`) y generará una URL pública instantánea con certificado SSL automático.

---

## Opción 2: Despliegue mediante GitHub en la Consola de Appwrite

1. Sube este repositorio a tu cuenta de **GitHub**.
2. Entra a tu consola de **[Appwrite Cloud](https://cloud.appwrite.io/)**.
3. Selecciona tu proyecto y ve a la sección **Sites / Hosting**.
4. Haz clic en **Create Site** (Crear Sitio) y selecciona **Connect with GitHub**.
5. Escoge el repositorio `franchelyzcm`.
6. Configuración de Build:
   - **Framework**: Static (HTML / CSS / JS)
   - **Root directory**: `./`
   - **Output directory / Entrypoint**: `index.html`
   - **Build command**: Dejar en blanco (no requiere compilación, es vanilla puro).
7. Haz clic en **Deploy**. Cada vez que hagas un `git push`, Appwrite desplegará automáticamente la nueva versión.

---

## Configuración del archivo `appwrite.json`
El archivo `appwrite.json` ya se encuentra en la raíz del proyecto configurado:
```json
{
  "projectId": "franchelyzcm",
  "projectName": "Franchely Zabala Portfolio",
  "sites": [
    {
      "$id": "franchelyzcm-portfolio",
      "name": "Franchely Zabala Portfolio",
      "framework": "static",
      "root": "./",
      "entrypoint": "index.html"
    }
  ]
}
```
