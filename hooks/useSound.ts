import { useCallback } from 'react';
import { useAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';

export function useSound() {
  const movePlayer = useAudioPlayer(require('../assets/sounds/move.mp3'));
  const wallPlayer = useAudioPlayer(require('../assets/sounds/wall.mp3'));
  const winPlayer = useAudioPlayer(require('../assets/sounds/win.mp3'));

  const playMove = useCallback(() => {
    try {
      movePlayer.seekTo(0);
      movePlayer.play();
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {
      console.log('Sound error:', e);
    }
  }, [movePlayer]);

  const playWall = useCallback(() => {
    try {
      wallPlayer.seekTo(0);
      wallPlayer.play();
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      setTimeout(() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }, 80);
    } catch (e) {
      console.log('Sound error:', e);
    }
  }, [wallPlayer]);

  const playWin = useCallback(() => {
    try {
      winPlayer.seekTo(0);
      winPlayer.play();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {
      console.log('Sound error:', e);
    }
  }, [winPlayer]);

  return { playMove, playWall, playWin };
}