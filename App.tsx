import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import SwipeReply from './src/pages/SwipeReply';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Demo from './src/pages/Demo';
import EmojiPicker from './src/pages/EmojiPicker';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>


      <SafeAreaProvider style={{ flex: 1 }}>
        {/* <SwipeReply /> */}
        {/* <Demo /> */}
        <EmojiPicker />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}



export default App;
