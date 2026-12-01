# Cámara y galería

## Ejecutar en el celular

Conecta la computadora y el celular a la misma red Wi-Fi. Desde la carpeta del proyecto, ejecuta `npm start` y escanea el QR con Expo Go compatible con SDK 58. En iPhone puedes escanearlo con Cámara.

El proyecto usa Expo SDK 58 (expo@58.1.0). [Ver la versión de Expo y los módulos instalados](evidencias/00-version-de-expo/sdk-58.png).

## Pruebas de la práctica

| Prueba | Qué comprobar en el celular |
| --- | --- |
| Permiso de cámara | Deniega el permiso y comprueba que la captura está bloqueada. Concédelo y comprueba que aparece el visor. |
| Cambio de lente | Apunta a un objeto y cambia a la cámara frontal. Compara las dos vistas si el equipo tiene ambas cámaras. |
| Foto guardada | Toma una foto y revisa la galería antes de guardarla. Vuelve a la app, pulsa **Guardar en galería** y busca la misma foto. |
| Foto descartada | Fotografía otro objeto, pulsa **Descartar** y comprueba que vuelves al visor y que la foto no aparece en la galería. |
| Video con audio | Graba de 3 a 5 segundos mientras hablas. Pulsa **Detener video**, reprodúcelo en la revisión, guárdalo y comprueba que se escucha también desde la galería. |
| Video descartado | Graba un segundo video, descártalo y comprueba que no aparece en la galería. |
| Permiso de galería | Si el sistema permite denegar la escritura, deniégala al guardar. Comprueba que aparece el aviso y que la captura sigue en revisión. |

La guía pide demostrar estos resultados y mostrar la versión de Expo con `npm ls expo expo-camera expo-media-library expo-video expo-file-system`. No indica una cantidad de capturas. Para documentar el audio sirve una grabación de pantalla con sonido o una demostración en el celular.

## Evidencias en el iPhone

| Prueba | Resultado |
| --- | --- |
| [1. Permiso de cámara](evidencias/01-permiso-de-camara/) | Con la cámara desactivada apareció «Abrir ajustes». Al activar el permiso y volver a la app, el visor mostró «Cámara lista». |
| [2. Cambio de lente](evidencias/02-cambio-de-lente/) | Con la cámara frontal se ve mi cara. Con la posterior se ve la guitarra. |
| [3. Foto guardada](evidencias/03-foto-guardada/) | Guardé la foto frontal y la encontré en la fototeca. La captura 11 muestra otra confirmación de guardado con la cámara posterior. |
| [4. Foto descartada](evidencias/04-foto-descartada/) | Revisé la foto de la guitarra y pulsé «Descartar». La foto no apareció entre los elementos recientes de la fototeca. |
| [5. Video con audio](evidencias/05-video-con-audio/) | Expo Go pidió acceso al micrófono. Revisé el video del parlante y lo guardé. En la fototeca aparece con una duración de seis segundos. El sonido se puede comprobar al reproducirlo en el celular. |
| [6. Video descartado](evidencias/06-video-descartado/) | Grabé con la cámara frontal, revisé el video y lo descarté. En la fototeca quedaron las capturas de pantalla de la prueba. |
| [7. Permiso de galería](evidencias/07-permiso-de-galeria/) | Al intentar guardar sin permiso, la app mostró un aviso y mantuvo la foto en revisión. En Ajustes seleccioné «Agregar fotos solamente». |

## Preguntas de cierre

1. **¿Qué permite cada permiso?** El permiso de cámara permite usar el sensor. Al guardar se solicita escritura en la galería. Se puede tomar una foto y revisarla aunque todavía no se haya autorizado guardarla.
2. **¿Por qué usar una referencia y un estado?** En `App.tsx`, `camara.current` apunta al visor y permite llamar a `takePictureAsync()`. El estado `lente` determina el valor de `facing`. Cambiar ese estado actualiza el visor y el nombre de la lente en pantalla.
3. **¿Cuándo pasa la captura a la galería?** Al tomar la foto o terminar el video se obtiene la URI del archivo temporal. La función `guardar` usa esa URI con `Asset.create`. Cuando termina, la captura ya tiene una entrada en la galería.
4. **¿Por qué hay que esperar a que termine el video?** La promesa de `recordAsync` sigue pendiente mientras se graba. `stopRecording()` da la orden de detener la grabación. La URI llega como resultado de la promesa cuando el archivo está listo.
5. **¿Qué pasa si se deniega el micrófono?** La app muestra un aviso y permite volver a intentarlo. Se pueden seguir tomando fotos. Para iniciar el video con sonido hay que conceder el permiso.
