import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useStore } from '../hooks/store';

export default function CakeShapeContainer() {
  const cakeShapesList = [
    'Round',
    'Pink Cake',
    'Heart',
    'Rectangle',
    'Oval',
    'Star',
  ];
  const setCakeShape = useStore(state => state.setCakeShape);
  const cakeShape = useStore(state => state.cake.shape);

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {cakeShapesList.map(shape => (
        <TouchableOpacity
          key={shape}
          style={{
            padding: 10,
            backgroundColor: shape === cakeShape ? 'lightblue' : 'white',
            marginBottom: 10,
            width: '30%',
            height: 130,
            borderRadius: 5,
            borderWidth: shape === cakeShape ? 2 : 0,
            borderColor: shape === cakeShape ? 'blue' : 'transparent',
          }}
          onPress={() => {
            setCakeShape(shape);
          }}
        >
          <Text>{shape}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
