import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

import AppNavigator from "./src/navigation/AppNavigator";
import ConnectivityBanner from "./src/components/ConnectivityBanner";
import { AuthProvider } from "./src/context/AuthContext";
import { TaskProvider } from "./src/context/TaskContext";
import useAnalytics from "./src/hooks/useAnalytics";
import logger from "./src/utils/logger";

export default function App() {
  const { initialize: initializeAnalytics } = useAnalytics();

  useEffect(() => {
    // TODO: Replace placeholder analytics init with production provider hook.
    initializeAnalytics().catch((error) => {
      logger.warn("Analytics failed to initialize", error);
    });
  }, [initializeAnalytics]);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <AuthProvider>
          <TaskProvider>
            <NavigationContainer>
              <ConnectivityBanner />
              <AppNavigator />
              <StatusBar style="light" />
            </NavigationContainer>
          </TaskProvider>
        </AuthProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
