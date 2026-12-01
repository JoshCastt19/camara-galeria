# Uso de la cámara y galería

Probé la aplicación en mi iPhone con Expo Go. [Versión de Expo (SDK 58)](evidencias/00-version-de-expo/sdk-58.png)

## Evidencias

1. [Activar la cámara desde Ajustes](evidencias/01-permiso-de-camara/)
2. [Cambiar entre cámara frontal y posterior](evidencias/02-cambio-de-lente/)
3. [Guardar una foto](evidencias/03-foto-guardada/)
4. [Descartar la foto de la guitarra](evidencias/04-foto-descartada/)
5. [Grabar y guardar el video del parlante](evidencias/05-video-con-audio/)
6. [Descartar un video](evidencias/06-video-descartado/)
7. [Intentar guardar sin permiso de galería](evidencias/07-permiso-de-galeria/)

## Preguntas de cierre

1. **¿Qué diferencia hay entre el permiso de cámara y el de galería?** El de cámara me permite tomar la foto. El de galería me permite guardarla en Fotos. Cuando intenté guardar sin ese permiso, la foto quedó en revisión.
2. **¿Por qué se usa una referencia para la cámara y un estado para la lente?** Uso `camara.current` para pedirle a la cámara que tome una foto o empiece a grabar. Al cambiar el estado `lente`, se actualiza `facing` y veo la otra cámara en pantalla.
3. **¿Cuándo pasa la captura de la caché a la galería?** Primero queda en un archivo temporal. Al pulsar «Guardar en galería», `Asset.create` usa la URI de ese archivo para añadirlo a Fotos.
4. **¿Por qué hay que esperar a que termine la grabación?** `stopRecording()` detiene la grabación. Cuando el archivo está listo, `recordAsync()` devuelve su URI y ya puedo revisar el video.
5. **¿Qué pasa si se niega el permiso de micrófono?** La app muestra un aviso y no inicia la grabación. Todavía puedo tomar fotos.
