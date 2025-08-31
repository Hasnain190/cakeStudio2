import { View, Text, ImageBackground } from 'react-native';
import React, { useEffect } from 'react';
import { useStore } from '../hooks/store';
import backgroundImage from '../assets/background.png';
import CakeSVG from '../assets/basic_round_cake.svg';
import CandleSVG from '../assets/candles.svg';
import PinkCakeSVG from '../assets/Candy_Pudding.svg';
import CakeRenderer from './CakeRenderer';

export default function PreviewCake() {
  const cake = useStore(state => state.cake);

  useEffect(() => {
    console.log(cake);
  }, [cake]);

  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="contain"
      style={{ flex: 1 }}
    >
      <CakeRenderer cake={cake} />
    </ImageBackground>
  );
}
