import { useEffect, useState, useCallback } from "react";
import NetInfo from "@react-native-community/netinfo";

export function useConnectivity() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsOnline(Boolean(state.isConnected && state.isInternetReachable));
    });

    return () => unsubscribe();
  }, []);

  const refresh = useCallback(async () => {
    const state = await NetInfo.fetch();
    setIsOnline(Boolean(state.isConnected && state.isInternetReachable));
  }, []);

  return {
    isOnline,
    refresh,
  };
}

export default useConnectivity;
