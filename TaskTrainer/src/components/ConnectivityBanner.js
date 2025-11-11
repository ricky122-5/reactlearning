import { Animated, StyleSheet } from "react-native";
import { useEffect, useRef } from "react";

import GlobalText from "./GlobalText";
import { useConnectivity } from "../hooks/useConnectivity";

export default function ConnectivityBanner() {
  const { isOnline } = useConnectivity();
  const translateY = useRef(new Animated.Value(-80)).current;

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: isOnline ? -80 : 0,
      useNativeDriver: true,
    }).start();
  }, [isOnline, translateY]);

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
      <GlobalText style={styles.text}>
        Offline mode: queued updates will sync when you reconnect.
      </GlobalText>
      {/* TODO: Show retry action and detailed status (mirrors NetworkErrorBanner). */}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F59E0B",
    paddingTop: 44,
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  text: {
    color: "#0F172A",
    textAlign: "center",
    fontWeight: "600",
  },
});
