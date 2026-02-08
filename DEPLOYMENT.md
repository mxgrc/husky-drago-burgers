# 🚀 GUÍA DE DEPLOYMENT EN VERCEL - PASO A PASO

Esta guía te llevará desde cero hasta tener tu aplicación en línea.

## ✅ CHECKLIST PRE-DEPLOYMENT

Antes de hacer el deploy, asegúrate de:

- [ ] Configurar el número de WhatsApp en `app/page.tsx` (línea 177)
- [ ] Verificar que todos los precios sean correctos
- [ ] Revisar horarios y dirección del local
- [ ] Probar la aplicación localmente con `npm run dev`

---

## 📝 OPCIÓN 1: DEPLOY DESDE VISUAL STUDIO CODE (MÁS FÁCIL)

### Paso 1: Preparar el proyecto

1. Abre Visual Studio Code
2. Abre la carpeta `husky-drago-burgers`
3. Abre una terminal (Terminal → Nueva Terminal)

### Paso 2: Inicializar Git

En la terminal de VS Code, ejecuta:

```bash
git init
git add .
git commit -m "Sistema de pedidos Husky Drago Burgers"
```

### Paso 3: Crear repositorio en GitHub

1. Ve a [github.com](https://github.com)
2. Click en el botón "+" arriba a la derecha
3. Click en "New repository"
4. Nombre: `husky-drago-burgers`
5. Descripción: "Sistema de pedidos online"
6. Mantén "Public" seleccionado
7. **NO** marques ninguna opción de inicialización
8. Click en "Create repository"

### Paso 4: Conectar tu código con GitHub

GitHub te mostrará comandos. Copia y ejecuta en la terminal de VS Code:

```bash
git remote add origin https://github.com/TU-USUARIO/husky-drago-burgers.git
git branch -M main
git push -u origin main
```

**Nota**: Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub.

### Paso 5: Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click en "Sign Up" (o "Login" si ya tienes cuenta)
3. Elige "Continue with GitHub"
4. Autoriza a Vercel
5. En el dashboard, click en "Add New..."
6. Selecciona "Project"
7. Busca `husky-drago-burgers` en la lista
8. Click en "Import"
9. Vercel detectará que es Next.js automáticamente
10. **NO cambies ninguna configuración**
11. Click en "Deploy"

### Paso 6: ¡Esperar!

- Vercel comenzará a construir tu app
- Esto tomará 1-3 minutos
- Verás una barra de progreso

### Paso 7: ¡Ya está!

- Cuando termine, verás confeti 🎉
- Vercel te mostrará la URL de tu app
- Será algo como: `husky-drago-burgers.vercel.app`
- Click en "Visit" para ver tu app en vivo

---

## 📝 OPCIÓN 2: DEPLOY DIRECTO SIN GITHUB

### Paso 1: Instalar Vercel CLI

Abre la terminal en VS Code y ejecuta:

```bash
npm install -g vercel
```

### Paso 2: Login en Vercel

```bash
vercel login
```

Te pedirá tu email. Ingrésalo y confirma en el email que recibirás.

### Paso 3: Deploy

```bash
vercel
```

Responde las preguntas:

```
? Set up and deploy "~/husky-drago-burgers"? [Y/n] → Y
? Which scope do you want to deploy to? → Selecciona tu cuenta
? Link to existing project? [y/N] → N
? What's your project's name? → husky-drago-burgers
? In which directory is your code located? → ./ (presiona Enter)
? Want to override the settings? [y/N] → N
```

### Paso 4: Deploy a producción

Una vez que el preview funcione, ejecuta:

```bash
vercel --prod
```

¡Listo! Te dará la URL final de tu aplicación.

---

## 🔄 ACTUALIZAR LA APP (DESPUÉS DEL PRIMER DEPLOY)

### Si usaste GitHub:

1. Haz los cambios en VS Code
2. En la terminal:
   ```bash
   git add .
   git commit -m "Descripción de los cambios"
   git push
   ```
3. Vercel automáticamente detectará los cambios y hará un nuevo deploy

### Si usaste CLI directa:

1. Haz los cambios en VS Code
2. En la terminal:
   ```bash
   vercel --prod
   ```

---

## 🎯 CONFIGURAR DOMINIO PERSONALIZADO (OPCIONAL)

Si tienes un dominio propio (ej: `dragoburgercl.com`):

1. Ve al dashboard de Vercel
2. Selecciona tu proyecto
3. Click en "Settings"
4. Click en "Domains"
5. Agrega tu dominio
6. Sigue las instrucciones para configurar el DNS

---

## 📱 COMPARTIR LA APP

Una vez deployada, comparte la URL:

- En Instagram Stories
- En el perfil de Instagram
- En estado de WhatsApp
- Imprime un QR code para el local
- Envíala a tus clientes frecuentes

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "command not found: npm"

→ Necesitas instalar Node.js: https://nodejs.org

### Error al hacer push a GitHub

→ Asegúrate de tener Git instalado
→ Configura tu email y nombre:
```bash
git config --global user.email "tu@email.com"
git config --global user.name "Tu Nombre"
```

### La app no se ve bien en el celular

→ Abre en modo incógnito para evitar caché
→ O presiona Ctrl+Shift+R para forzar recarga

### Los pedidos no llegan a WhatsApp

→ Revisa que el número esté en formato correcto: `56912345678`
→ Sin +, sin espacios, sin guiones

---

## 📞 SIGUIENTE PASO

Una vez que la app esté en línea:

1. ✅ Pruébala completamente desde tu celular
2. ✅ Haz un pedido de prueba a tu propio WhatsApp
3. ✅ Compártela con amigos para que prueben
4. ✅ Cuando estés seguro, compártela públicamente

---

## 💡 TIPS FINALES

- La app es completamente gratis en Vercel (hasta 100GB de ancho de banda)
- Los cambios que hagas se reflejan automáticamente
- Puedes ver estadísticas de uso en el dashboard de Vercel
- Vercel te enviará emails si hay algún problema

**¡Éxito con tu nueva app de pedidos! 🍔🚀**
