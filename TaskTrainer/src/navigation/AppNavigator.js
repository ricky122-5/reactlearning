import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useMemo } from "react";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../context/AuthContext";
import WelcomeScreen from "../screens/WelcomeScreen";
import TaskListScreen from "../screens/TaskListScreen";
import CreateTaskScreen from "../screens/CreateTaskScreen";
import TaskDetailScreen from "../screens/TaskDetailScreen";
import SettingsScreen from "../screens/SettingsScreen";
import AuthGuard from "./AuthGuard";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICON_MAP = {
  Tasks: "checkmark-done-outline",
  CreateTask: "add-circle-outline",
  Settings: "settings-outline",
};

function TaskTabs() {
  const tabBarIcon = ({ color, size, focused, route }) => {
    const iconName = TAB_ICON_MAP[route.name] ?? "cube-outline";
    // TODO: Replace placeholder icon logic with design-driven iconography & states.
    return <Ionicons name={iconName} size={size} color={color} />;
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#3D5AF1",
        tabBarInactiveTintColor: "#94A3B8",
        tabBarIcon: (props) => tabBarIcon({ ...props, route }),
      })}
    >
      <Tab.Screen
        name="Tasks"
        component={TaskListScreen}
        options={{
          title: "My Tasks",
        }}
      />
      <Tab.Screen
        name="CreateTask"
        component={CreateTaskScreen}
        options={{
          title: "Create",
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: "Settings",
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated, initialLoading } = useAuth();

  const authResolved = useMemo(() => !initialLoading, [initialLoading]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {authResolved && isAuthenticated ? (
        <>
          <Stack.Screen name="AppTabs">
            {() => (
              <AuthGuard>
                <TaskTabs />
              </AuthGuard>
            )}
          </Stack.Screen>
          <Stack.Screen
            name="TaskDetail"
            component={TaskDetailScreen}
            options={{
              headerShown: true,
              title: "Task Detail",
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen
            name="AuthFlow"
            component={WelcomeScreen}
            options={{
              // TODO: Replace with dedicated auth flow once implemented.
              presentation: "modal",
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
