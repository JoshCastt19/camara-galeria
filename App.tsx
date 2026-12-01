import { useRef, useState } from 'react';
import { Alert, Image, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions, useMicrophonePermissions, type CameraMode, type CameraType } from 'expo-camera';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { File } from 'expo-file-system';
import { StatusBar } from 'expo-status-bar';
import { VistaVideo } from './components/VistaVideo';

type Captura = { uri: string; tipo: 'foto' | 'video' };

function Boton({ texto, accion, desactivado = false, principal = false }: {
  texto: string; accion: () => void; desactivado?: boolean; principal?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" disabled={desactivado} onPress={accion}
      style={({ pressed }) => [s.boton, principal && s.principal, (desactivado || pressed) && s.atenuado]}>
      <Text style={principal ? s.textoPrincipal : s.texto}>{texto}</Text>
    </Pressable>
  );
}

function abrirAjustes() {
  void Linking.openSettings().catch(() => Alert.alert('Permisos', 'Abre los ajustes de permisos de la aplicación.'));
}

function Camara() {
  const camara = useRef<CameraView>(null);
  const bloqueo = useRef(false);
  const [permiso, pedirCamara] = useCameraPermissions();
  const [microfono, pedirMicrofono] = useMicrophonePermissions();
  const [lente, setLente] = useState<CameraType>('back');
  const [modo, setModo] = useState<CameraMode>('picture');
  const [lista, setLista] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [grabando, setGrabando] = useState(false);
  const [captura, setCaptura] = useState<Captura | null>(null);
  const [errorCamara, setErrorCamara] = useState(false);

  async function ejecutar(tarea: () => Promise<void>, mensaje: string) {
    if (bloqueo.current) return;
    bloqueo.current = true;
    setOcupado(true);
    try {
      await tarea();
    } catch {
      Alert.alert('Ocurrió un problema', mensaje);
    } finally {
      bloqueo.current = false;
      setOcupado(false);
    }
  }

  function capturar() {
    if (grabando) {
      camara.current?.stopRecording();
      return;
    }
    if (!lista || !camara.current) return;
    void ejecutar(async () => {
      if (modo === 'picture') {
        const foto = await camara.current?.takePictureAsync();
        if (!foto?.uri) throw new Error();
        setCaptura({ uri: foto.uri, tipo: 'foto' });
        return;
      }
      const permisoAudio = microfono?.granted ? microfono : await pedirMicrofono();
      if (!permisoAudio.granted) {
        Alert.alert('Micrófono', 'Para grabar con sonido, permite usar el micrófono.',
          permisoAudio.canAskAgain ? undefined : [{ text: 'Cerrar' }, { text: 'Abrir ajustes', onPress: abrirAjustes }]);
        return;
      }
      setGrabando(true);
      try {
        const video = await camara.current?.recordAsync({ maxDuration: 30 });
        if (!video?.uri) throw new Error();
        setCaptura({ uri: video.uri, tipo: 'video' });
      } finally {
        setGrabando(false);
      }
    }, modo === 'picture' ? 'No se pudo tomar la foto.' : 'No se pudo grabar el video.');
  }

  function terminarRevision() {
    setLista(false);
    setCaptura(null);
  }

  function guardar() {
    if (!captura) return;
    void ejecutar(async () => {
      const permisoGaleria = await requestPermissionsAsync(true);
      if (!permisoGaleria.granted) {
        Alert.alert('Galería', 'Se necesita permiso para guardar la captura.',
          permisoGaleria.canAskAgain ? undefined : [{ text: 'Cerrar' }, { text: 'Abrir ajustes', onPress: abrirAjustes }]);
        return;
      }
      await Asset.create(captura.uri);
      terminarRevision();
      Alert.alert('Listo', 'Se guardó en la galería.');
    }, 'No se pudo guardar la captura.');
  }

  function descartar() {
    if (!captura) return;
    void ejecutar(async () => {
      const archivo = new File(captura.uri);
      if (archivo.exists) archivo.delete();
      terminarRevision();
    }, 'No se pudo eliminar el archivo temporal.');
  }

  if (!permiso?.granted) return (
    <View style={s.centro}>
      <Text style={s.titulo}>{permiso ? 'Acceso a la cámara' : 'Consultando permiso…'}</Text>
      {permiso && <Boton principal texto={permiso.canAskAgain ? 'Permitir cámara' : 'Abrir ajustes'}
        accion={permiso.canAskAgain ? () => void ejecutar(async () => { await pedirCamara(); }, 'Revisa el permiso de cámara.') : abrirAjustes} />}
    </View>
  );

  if (captura) return (
    <View style={s.pantalla}>
      <Text style={s.cabecera}>Revisar {captura.tipo}</Text>
      {captura.tipo === 'foto'
        ? <Image source={{ uri: captura.uri }} resizeMode="contain" style={s.visor} />
        : <VistaVideo key={captura.uri} uri={captura.uri} />}
      <View style={s.panel}>
        <Boton principal texto="Guardar en galería" accion={guardar} desactivado={ocupado} />
        <Boton texto="Descartar" accion={descartar} desactivado={ocupado} />
      </View>
    </View>
  );

  return (
    <View style={s.pantalla}>
      <Text style={s.cabecera}>{modo === 'picture' ? 'Foto' : 'Video'} · Cámara {lente === 'back' ? 'posterior' : 'frontal'}</Text>
      <CameraView key={lente + modo} ref={camara} style={s.visor} facing={lente} mode={modo}
        onCameraReady={() => { setLista(true); setErrorCamara(false); }}
        onMountError={() => { setLista(false); setErrorCamara(true); }} />
      <View style={s.panel}>
        <Text accessibilityLiveRegion="polite" style={s.estado}>
          {grabando ? 'Grabando · máximo 30 s' : errorCamara ? 'Cámara no disponible' : lista ? 'Cámara lista' : 'Iniciando cámara…'}
        </Text>
        <View style={s.fila}>
          <Boton texto="Cambiar lente" desactivado={ocupado} accion={() => {
            setLista(false); setErrorCamara(false); setLente(lente === 'back' ? 'front' : 'back');
          }} />
          <Boton texto={modo === 'picture' ? 'Pasar a video' : 'Pasar a foto'} desactivado={ocupado} accion={() => {
            setLista(false); setErrorCamara(false); setModo(modo === 'picture' ? 'video' : 'picture');
          }} />
        </View>
        <Boton principal texto={modo === 'picture' ? 'Tomar foto' : grabando ? 'Detener video' : 'Grabar video'}
          accion={capturar} desactivado={!lista || (ocupado && !grabando)} />
      </View>
    </View>
  );
}

export default function App() {
  return <SafeAreaProvider><SafeAreaView style={s.pantalla}><StatusBar style="light" /><Camara /></SafeAreaView></SafeAreaProvider>;
}

const s = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: '#111817' },
  centro: { flex: 1, justifyContent: 'center', padding: 24, gap: 20 },
  titulo: { color: 'white', fontSize: 24, fontWeight: '600' },
  cabecera: { color: 'white', fontSize: 19, fontWeight: '600', padding: 16 },
  visor: { flex: 1 },
  panel: { padding: 16, gap: 10 },
  estado: { color: '#cae1d8', textAlign: 'center' },
  fila: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  boton: { paddingHorizontal: 16, paddingVertical: 13, borderRadius: 12, backgroundColor: '#293832', alignItems: 'center' },
  principal: { backgroundColor: '#abe6cd' },
  atenuado: { opacity: 0.5 },
  texto: { color: 'white', fontWeight: '500' },
  textoPrincipal: { color: '#14261e', fontWeight: '700' },
});
