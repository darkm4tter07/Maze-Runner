import { View, Text, TouchableOpacity } from 'react-native';
import { ThemeColors } from '@/constants/theme';

interface ControlsProps {
  onMove: (direction: 'up' | 'down' | 'left' | 'right') => void;
  colors: ThemeColors;
}

export function Controls({ onMove, colors }: ControlsProps) {
  const buttonStyle = {
    width: 64,
    height: 64,
    backgroundColor: colors.button,
    borderRadius: 8,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    margin: 4,
    borderWidth: 1,
    borderColor: colors.border,
  };

  const arrowStyle = {
    color: colors.text,
    fontSize: 24,
    fontFamily: 'Creepster_400Regular',
  };

  return (
    <View style={{ alignItems: 'center' }}>
      <View>
        <TouchableOpacity style={buttonStyle} onPress={() => onMove('up')}>
          <Text style={arrowStyle}>↑</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity style={buttonStyle} onPress={() => onMove('left')}>
          <Text style={arrowStyle}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={buttonStyle} onPress={() => onMove('down')}>
          <Text style={arrowStyle}>↓</Text>
        </TouchableOpacity>
        <TouchableOpacity style={buttonStyle} onPress={() => onMove('right')}>
          <Text style={arrowStyle}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}