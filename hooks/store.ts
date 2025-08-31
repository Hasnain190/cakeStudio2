import { create } from 'zustand';
export interface StoreState {
  cake: {
    shape: string;
    layers: number;
    candles: number;
    icing: string;
    toppings: string[];
  };
  setCakeShape: (shape: string) => void;
  setCakeLayers: (layers: number) => void;
  setCakeCandles: (candles: number) => void;
}

export const useStore = create<StoreState>(set => ({
  cake: {
    shape: 'round',
    layers: 1,
    candles: 0,
    icing: 'vanilla',
    toppings: [],
  },
  setCakeShape: shape => set(state => ({ cake: { ...state.cake, shape } })),
  setCakeLayers: (layers: number) =>
    set(state => ({ cake: { ...state.cake, layers } })),
  setCakeCandles: (candles: number) =>
    set(state => ({ cake: { ...state.cake, candles } })),
}));
