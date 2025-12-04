import Octicons from "@expo/vector-icons/Octicons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";

export default function TabLayout() {
  return (
    <>
      <StatusBar style="auto" />

      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#2D6DF6",
          tabBarInactiveTintColor: "#9E9E9E",
          tabBarStyle: {
            backgroundColor: "#ffffff",
            borderTopWidth: 0,
            height: Platform.OS === "ios" ? 88 : 70,
            paddingBottom: Platform.OS === "ios" ? 20 : 12,
            paddingTop: 12,

            shadowColor: "#000",
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 4,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
            marginTop: 4,
          },
          headerStyle: {
            backgroundColor: "#F9F9F9",
          },
          headerTitleStyle: {
            fontWeight: "700",
            fontSize: 18,
            color: "#2E3A59",
          },
          headerShadowVisible: false,
        }}
      >

        <Tabs.Screen
          name="index"
          options={{
            title: "Início",
            tabBarIcon: ({ color, focused }) => (
              <Octicons
                name={focused ? "home" : "home"}
                size={26}
                color={color}
              />
            ),
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Perfil",
            tabBarIcon: ({ color, focused }) => (
              <Octicons
                name={focused ? "person" : "person"}
                size={26}
                color={color}
              />
            ),
            headerShown: false,
          }}
        />
      </Tabs>
    </>
  );
}
