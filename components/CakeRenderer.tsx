import { View, Text } from 'react-native';
import React from 'react';

import { StoreState } from '../hooks/store';
import { decorations, shapes } from '../assets/assetMap';
export default function CakeRenderer({ cake }: { cake: StoreState['cake'] }) {
  const ShapeSVG = shapes[cake.shape as keyof typeof shapes];
  const CandleSVG = decorations.candles;
  return (
    <View
      style={{
        width: 300,
        height: 300,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* Base cake shape */}
      {ShapeSVG && <ShapeSVG width="100%" height="100%" />}

      {/* Candles on top (repeat based on count) */}
      {cake.candles > 0 &&
        [...Array(cake.candles)].map((_, i) => (
          <View
            key={i}
            style={{
              position: 'absolute',
              top: 20, // adjust depending on svg
              left: 100 + i * 30, // spread them out
            }}
          >
            <CandleSVG width={30} height={30} />
          </View>
        ))}

      {/* Later you can add icing/toppings */}
    </View>
  );
}
