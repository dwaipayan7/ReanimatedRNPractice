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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Test1 from './src/pages/Test1';
import Test2 from './src/pages/Test2';
import AuthProvider from './src/components/AuthProvider';
import UsersScreen from './src/pages/Test3';



export const queryClient = new QueryClient();
function App() {

  const isDarkMode = useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* <QueryClientProvider client={queryClient}> */}

      <SafeAreaProvider style={{ flex: 1 }}>
        <AuthProvider>
          {/* <SwipeReply /> */}
          {/* <Demo /> */}
          {/* <EmojiPicker /> */}
          {/* <Test1 /> */}
          {/* <Test2 /> */}
          <UsersScreen />
        </AuthProvider>
      </SafeAreaProvider>
      {/* </QueryClientProvider> */}
    </GestureHandlerRootView>
  );
}



export default App;
