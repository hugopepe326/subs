# Despliegue en Vercel - AI Subtitles

## Configuración de Variables de Entorno

Para desplegar esta aplicación en Vercel, necesitas configurar las siguientes variables de entorno:

### Variables Requeridas

1. **TOGETHER_API_KEY** (Requerido)
   - Obtén tu API key en: https://api.together.ai/settings/api-keys
   - Esta clave se usa para la transcripción de audio

2. **BLOB_READ_WRITE_TOKEN** (Requerido para uploads > 4.5MB)
   - Obtén este token desde el dashboard de Vercel
   - Ve a: Vercel Dashboard → Storage → Blob
   - Necesario para manejar archivos grandes

3. **YTDOWNLOAD_API_KEY** (Opcional)
   - Obtén tu API key en: https://www.ytdownload.io/
   - Solo necesario si quieres soporte para descargas de YouTube

### Configuración del Proyecto

El proyecto está configurado para manejar la ausencia de FFmpeg en el entorno de Vercel:

- Las funciones de procesamiento de video están protegidas contra la falta de FFmpeg
- El API de burn subtítulos retornará un error 503 si FFmpeg no está disponible
- El build no fallará por la ausencia de FFmpeg

### Pasos para Desplegar

1. **Conectar repositorio en Vercel**
   - Ve a https://vercel.com
   - Importa tu repositorio de GitHub/GitLab

2. **Configurar variables de entorno**
   - Ve a Settings → Environment Variables
   - Agrega las variables mencionadas arriba

3. **Configurar límites de tiempo**
   - El archivo `vercel.json` ya configura los límites de tiempo para las funciones API
   - Las funciones de procesamiento tienen un máximo de 300 segundos (5 minutos)

4. **Habilitar Vercel Blob Storage** (opcional pero recomendado)
   - Ve a Storage → Blob
   - Crea un nuevo store
   - Copia el token de lectura/escritura

### Notas Importantes

- **FFmpeg**: No está disponible en el entorno de Vercel por defecto. Las funciones de procesamiento de video estarán deshabilitadas.
- **Procesamiento de video**: Para habilitar el procesamiento de video, necesitarías usar un servicio externo o una función edge con FFmpeg wasm.
- **Transcripción**: La funcionalidad de transcripción de audio funciona sin FFmpeg.

### Solución Alternativa para Video Processing

Si necesitas procesamiento de video, considera:
- Usar un servicio externo como Cloudflare Stream
- Implementar FFmpeg.wasm en el cliente
- Usar una función Lambda de AWS con FFmpeg pre-instalado

### Verificación Post-Despliegue

Después del despliegue, verifica que:
- [ ] La transcripción de audio funciona
- [ ] Los uploads de archivos pequeños funcionan
- [ ] El API de burn subtítulos retorna error 503 (esperado sin FFmpeg)
- [ ] La interfaz de usuario carga correctamente