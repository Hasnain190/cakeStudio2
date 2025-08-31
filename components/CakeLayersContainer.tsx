import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useStore } from '../hooks/store';

export default function CakeLayersContainer() {
  const setCakeLayers = useStore(state => state.setCakeLayers);
  const selectedLayers = useStore(state => state.cake.layers);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {[1, 2, 3].map(layer => (
        <TouchableOpacity
          style={{
            padding: 10,
            backgroundColor: layer === selectedLayers ? 'lightblue' : 'white',
            marginBottom: 10,
            width: '30%',
            height: 130,
            borderRadius: 5,
            borderWidth: layer === selectedLayers ? 2 : 0,
            borderColor: layer === selectedLayers ? 'blue' : 'transparent',
          }}
          key={layer}
          onPress={() => {
            setCakeLayers(layer);
          }}
        >
          <Text>{layer}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
