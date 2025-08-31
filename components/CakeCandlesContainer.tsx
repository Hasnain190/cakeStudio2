import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { useStore } from '../hooks/store';

export default function CakeCandlesContainer() {
  const setCakeCandles = useStore(state => state.setCakeCandles);
  const selectedCandles = useStore(state => state.cake.candles);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {
        /* Assuming you want to set the number of layers to 1, 2, or 3 */
        [1, 2, 3].map(candle => (
          <TouchableOpacity
            key={candle}
            style={{
              padding: 10,
              backgroundColor: 'white',
              marginBottom: 10,
              width: '30%',
              height: 130,
              borderRadius: 5,
              borderWidth: candle === selectedCandles ? 2 : 0,
              borderColor: candle === selectedCandles ? 'blue' : 'transparent',
            }}
            onPress={() => {
              setCakeCandles(candle);
            }}
          >
            <Text>{candle}</Text>
          </TouchableOpacity>
        ))
      }
    </View>
  );
}
