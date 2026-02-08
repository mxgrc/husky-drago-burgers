# ⚡ INICIO RÁPIDO - 5 PASOS

Para tener tu app funcionando en menos de 30 minutos.

---

## 🎯 LO QUE VAS A LOGRAR

Al final de esta guía tendrás:
- ✅ Una app web profesional para tomar pedidos
- ✅ Integración directa con WhatsApp
- ✅ URL pública para compartir con clientes
- ✅ Sistema 100% funcional y responsive

---

## 📋 ANTES DE EMPEZAR

Necesitas tener instalado:
1. **Node.js** → https://nodejs.org (versión LTS)
2. **Visual Studio Code** → https://code.visualstudio.com

Si no los tienes, instálalos primero (toma 5 minutos).

---

## 🚀 LOS 5 PASOS

### ⬇️ PASO 1: ABRIR EL PROYECTO (2 minutos)

1. Abre Visual Studio Code
2. Menu: `File` → `Open Folder`
3. Selecciona la carpeta `husky-drago-burgers`
4. Listo, verás los archivos en la barra izquierda

---

### 📦 PASO 2: INSTALAR DEPENDENCIAS (3 minutos)

1. En VS Code, abre la terminal:
   - Menu: `Terminal` → `New Terminal`
   - O presiona: `Ctrl + ñ`

2. Ejecuta este comando:
   ```bash
   npm install
   ```

3. Espera a que termine (verás muchas líneas de texto)

---

### 📱 PASO 3: CONFIGURAR WHATSAPP (1 minuto)

1. En VS Code, presiona `Ctrl + P`
2. Escribe: `page.tsx` y presiona Enter
3. Presiona `Ctrl + G` y escribe: `177`
4. Verás esta línea:
   ```typescript
   const phoneNumber = '56900000000';
   ```
5. Cámbiala por tu número de WhatsApp:
   ```typescript
   const phoneNumber = '56912345678'; // TU NÚMERO
   ```
   - Formato: código de país + número
   - Sin +, sin espacios, sin guiones
   - Ejemplo Chile: 56912345678

6. Guarda: `Ctrl + S`

---

### ✅ PASO 4: PROBAR LOCALMENTE (5 minutos)

1. En la terminal de VS Code, ejecuta:
   ```bash
   npm run dev
   ```

2. Espera a ver:
   ```
   ▲ Next.js 14.x.x
   - Local: http://localhost:3000
   ```

3. Abre tu navegador en: **http://localhost:3000**

4. **PRUEBA LA APP:**
   - Click en "IR A PEDIR"
   - Agrega algunas hamburguesas
   - Click en "Ver Pedido"
   - Click en "ENVIAR AL WHATSAPP"
   - Verifica que el mensaje se vea bien

5. ¿Todo funciona? ¡Perfecto! Continúa al paso 5
   ¿Algo no funciona? Ve a la sección de "Problemas Comunes" abajo

---

### 🌐 PASO 5: PUBLICAR EN INTERNET (15 minutos)

Ahora que funciona, súbelo a internet:

#### Opción A: Con GitHub + Vercel (Recomendado)

1. **Crea cuenta en GitHub**:
   - Ve a https://github.com
   - Click en "Sign up"
   - Sigue los pasos

2. **Sube tu código**:
   - En la terminal de VS Code, ejecuta:
   ```bash
   git init
   git add .
   git commit -m "Primera versión"
   ```
   
   - Ve a GitHub y crea un nuevo repositorio:
     - Click en "+" → "New repository"
     - Nombre: `husky-drago-burgers`
     - Click en "Create repository"
   
   - Copia y ejecuta los comandos que GitHub te muestra:
   ```bash
   git remote add origin https://github.com/TU-USUARIO/husky-drago-burgers.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy en Vercel**:
   - Ve a https://vercel.com
   - Click en "Sign up"
   - Elige "Continue with GitHub"
   - En el dashboard: "Add New..." → "Project"
   - Busca `husky-drago-burgers`
   - Click en "Import"
   - Click en "Deploy"
   - Espera 2-3 minutos
   - ¡LISTO! Tendrás tu URL

#### Opción B: Deploy directo con CLI

1. Instala Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Responde las preguntas (acepta todo por defecto)

5. Deploy a producción:
   ```bash
   vercel --prod
   ```

---

## 🎉 ¡YA ESTÁ!

Tu app está en línea. Ahora puedes:

1. **Comparte la URL**:
   - En Instagram Stories
   - En tu bio de Instagram
   - Por WhatsApp a tus clientes
   - Crea un QR code para el local

2. **Prueba con clientes reales**:
   - Pide a amigos que hagan un pedido de prueba
   - Verifica que los mensajes lleguen bien
   - Ajusta lo que sea necesario

3. **Disfruta**:
   - Los pedidos llegarán automáticamente a WhatsApp
   - Ya no necesitas estar escribiendo menús
   - Los clientes pueden pedir fácilmente

---

## 🐛 PROBLEMAS COMUNES

### "npm: command not found"
**Solución**: Node.js no está instalado
- Instala Node.js desde https://nodejs.org
- Reinicia VS Code
- Intenta de nuevo

### "Cannot find module..."
**Solución**: Las dependencias no se instalaron bien
```bash
rm -rf node_modules
npm install
```

### Los cambios no se ven
**Solución**:
- Guarda el archivo: `Ctrl + S`
- Si el servidor está corriendo, debería recargar solo
- Si no: detén (`Ctrl + C`) y ejecuta `npm run dev` de nuevo

### Error al hacer git push
**Solución**: Configura Git primero
```bash
git config --global user.email "tu@email.com"
git config --global user.name "Tu Nombre"
```

### El WhatsApp no se abre
**Solución**: Verifica el número
- Debe ser formato: `56912345678`
- Sin +, sin espacios, sin guiones
- Código de país correcto

---

## 📚 SIGUIENTES PASOS

1. **Lee la guía completa**: Abre `README.md`
2. **Personaliza la app**: Abre `PERSONALIZACION.md`
3. **Aprende a actualizar**: Abre `DEPLOYMENT.md`

---

## 💡 TIPS FINALES

- **Haz cambios pequeños**: Prueba cada cambio antes del siguiente
- **Guarda siempre**: `Ctrl + S` después de cada edición
- **Prueba en el celular**: La app está optimizada para móvil
- **No tengas miedo**: Si algo se rompe, siempre puedes volver a empezar

---

## 🆘 ¿NECESITAS AYUDA?

Si te atascas en algún paso:

1. Lee el error completo (no entres en pánico)
2. Busca en Google el mensaje de error
3. Revisa que seguiste cada paso exactamente
4. Intenta cerrar y abrir VS Code
5. Intenta reiniciar tu computadora

La mayoría de problemas se resuelven con estos pasos simples.

---

## 🎯 CHECKLIST FINAL

Antes de compartir la app públicamente:

- [ s] Node.js instalado
- [ s] Proyecto abierto en VS Code
- [ s] Dependencias instaladas (`npm install`)
- [ s] Número de WhatsApp configurado
- [ s] App funciona en `localhost:3000`
- [ s] Pedido de prueba exitoso
- [ s] WhatsApp se abre correctamente
- [ ] App desplegada en Vercel
- [ ] URL pública funciona
- [ ] Pedido de prueba desde otra persona funciona

**¡Felicitaciones por tu nueva app! 🍔🎉**

---

## 📞 SIGUIENTE PASO

Ahora que tienes la app funcionando:

1. Compártela con 2-3 amigos primero
2. Pídeles que hagan pedidos de prueba
3. Ajusta cualquier detalle
4. Cuando estés 100% seguro, compártela públicamente

**¡Mucho éxito con Husky Drago Burgers! 🚀**
