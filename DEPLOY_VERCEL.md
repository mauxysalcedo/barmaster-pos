# Publicar BarMaster en Vercel

1. Entra a [vercel.com](https://vercel.com/) y conecta tu cuenta de GitHub.
2. Elige **Add New Project** y luego **Import Git Repository**.
3. Selecciona **mauxysalcedo/barmaster-pos**. Si Vercel pide acceso, autoriza el acceso al repositorio privado.
4. Deja **Root Directory** en la carpeta principal del repositorio.
5. Usa **Build Command** `npm run build` y **Output Directory** `dist`. No agregues variables de entorno.
6. Pulsa **Deploy**. Vercel te dará un enlace para abrir la aplicación.

## Antes de usarla con un bar

El repositorio de GitHub es privado, pero la dirección publicada en Vercel será accesible por internet. La app no tiene inicio de sesión y guarda los datos en cada navegador; las ventas de un equipo no aparecen en otro. Úsala primero para probar. Para compartir inventario y caja entre personas se requiere una base de datos y usuarios.
