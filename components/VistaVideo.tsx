import { VideoView, useVideoPlayer } from 'expo-video';

export function VistaVideo({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri);
  return <VideoView player={player} nativeControls contentFit="contain" style={{ flex: 1 }} />;
}
