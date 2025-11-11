import { useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

import { useAuth } from "../context/AuthContext";

export default function AuthGuard({ children, fallbackRoute = "Welcome" }) {
  const navigation = useNavigation();
  const { isAuthenticated, initialLoading } = useAuth();

  useEffect(() => {
    if (!initialLoading && !isAuthenticated) {
      navigation.reset({
        index: 0,
        routes: [{ name: fallbackRoute }],
      });
    }
  }, [fallbackRoute, initialLoading, isAuthenticated, navigation]);

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
