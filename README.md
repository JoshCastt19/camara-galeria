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

1. **¿Qué diferencia hay entre el permiso de cámara y el de galería?** Con el permiso de cámara pude tomar la foto y revisarla. Para guardarla en Fotos necesitaba el permiso de galería. Cuando intenté guardarla sin ese permiso, la foto quedó en revisión. Fui a Ajustes y seleccioné «Agregar fotos solamente».
2. **¿Por qué se usa una referencia para la cámara y un estado para la lente?** Con `camara.current` accedo a la cámara que está abierta para tomar una foto o empezar a grabar. El estado `lente` guarda cuál estoy usando. Cuando pulso «Cambiar lente», cambia el valor de `facing` y el visor muestra la otra cámara.
3. **¿Cuándo pasa la captura de la caché a la galería?** Mientras la reviso, la captura sigue en un archivo temporal. Cuando pulso «Guardar en galería», `Asset.create` usa la URI de ese archivo para añadirlo a Fotos. Si la descarto, la app borra el archivo temporal.
4. **¿Por qué hay que esperar a que termine la grabación?** Mientras grabo, el video todavía se está creando. Cuando pulso «Detener video», `stopRecording()` da la orden de parar. Una vez listo el archivo, se resuelve la promesa de `recordAsync()` y la app usa la URI para mostrarme el video.
5. **¿Qué pasa si se niega el permiso de micrófono?** Si niego el permiso, la app me avisa que necesita el micrófono para grabar con sonido y el video no empieza. Puedo volver al modo foto y seguir tomando fotos.
