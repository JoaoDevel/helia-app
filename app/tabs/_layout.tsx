import { Tabs } from "expo-router";
import {
  BookmarkIcon,
  HouseIcon,
  MagnifyingGlassIcon,
  UserSquareIcon,
} from "phosphor-react-native";
import { Text, View } from "react-native";

// screenOptions={{ headerShown: false }} ele remove o header padrão do stack navigator
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#181a20",
          height: 90,
          paddingTop: 15,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#1ab65c",
        tabBarInactiveTintColor: "#757575",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color }) => (
            <View>
              <HouseIcon size={30} color={color} weight="fill" />
              <Text style={{ color: color, fontSize: 10 }}>Home</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ color }) => (
            <View>
              <MagnifyingGlassIcon size={30} color={color} weight="fill" />
              <Text style={{ color: color, fontSize: 10 }}>Search</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color }) => (
            <View>
              <UserSquareIcon size={30} color={color} weight="fill" />
              <Text style={{ color: color, fontSize: 10 }}>Profile</Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="booking"
        options={{
          tabBarIcon: ({ color }) => (
            <View>
              <BookmarkIcon size={30} color={color} weight="fill" />
              <Text style={{ color: color, fontSize: 10 }}>Booking</Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
