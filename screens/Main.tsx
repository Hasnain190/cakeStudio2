import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import PreviewCake from '../components/PreviewCake';
import CakeShapeContainer from '../components/CakeShapeContainer';
import CakeLayersContainer from '../components/CakeLayersContainer';
import CakeCandlesContainer from '../components/CakeCandlesContainer';

export default function Main() {
  const cakeOptionsList = [
    'Shape',
    'Candles',
    'Decorations',
    'Toppings',
  ] as const;
  const [cakeOptionToDisplay, setCakeOptionToDisplay] =
    useState<(typeof cakeOptionsList)[number]>('Shape');

  return (
    <View style={{ flex: 1, margin: 10 }}>
      {/* render preview component */}
      <View
        style={{
          height: 300,
          width: '100%',
          backgroundColor: 'lightgray',
          marginBottom: 20,
        }}
      >
        <PreviewCake />
      </View>

      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0, marginBottom: 20 }}
      >
        <View
          style={{
            flexDirection: 'row',
            gap: 10,
          }}
        >
          {cakeOptionsList.map(option => (
            <TouchableOpacity
              style={{
                backgroundColor:
                  option === cakeOptionToDisplay ? 'blue' : 'gray',
                padding: 10,
                borderRadius: 5,
                height: 50,
                width: 100,
              }}
              key={option}
              onPress={() => {
                setCakeOptionToDisplay(option);
              }}
            >
              <Text style={{ color: 'white' }}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {cakeOptionToDisplay === 'Shape' && <CakeShapeContainer />}
        {/* {cakeOptionToDisplay === 'Layers' && <CakeLayersContainer />} */}
        {cakeOptionToDisplay === 'Candles' && <CakeCandlesContainer />}
      </ScrollView>
    </View>
  );
}
