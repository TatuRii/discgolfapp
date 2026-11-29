import { TextStyle, TouchableOpacity, View, ViewStyle } from "react-native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { House, Map, CircleUserRound, CircleEllipsis } from "lucide-react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { Text } from "@/components/Text"
import { HomeScreen } from "@/screens/HomeScreen"
import { MapScreen } from "@/screens/MapScreen"
import { MoreScreen } from "@/screens/MoreScreen"
import { ProfileScreen } from "@/screens/ProfileScreen"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

export type BottomNavigatorParamList = {
  Home: undefined
  Map: undefined
  Play: undefined
  Profile: undefined
  More: undefined
}

const Tab = createBottomTabNavigator<BottomNavigatorParamList>()

const PlaceholderScreen = () => null

export const BottomNavigator = () => {
  const { bottom } = useSafeAreaInsets()
  const {
    themed,
    theme: { colors },
  } = useAppTheme()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: themed([$tabBar, { height: bottom + 70 }]),
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.text,
        tabBarLabelStyle: themed($tabBarLabel),
        tabBarItemStyle: themed($tabBarItem),
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <House color={focused ? colors.tint : colors.tintInactive} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Map color={focused ? colors.tint : colors.tintInactive} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Play"
        component={PlaceholderScreen}
        options={{
          tabBarLabel: () => null,
          tabBarIcon: () => null,
          tabBarButton: (props) => (
            <TouchableOpacity
              onPress={props.onPress}
              accessibilityState={props.accessibilityState}
              activeOpacity={0.85}
              style={[props.style, themed($playButtonWrapper)]}
            >
              <View style={themed($playButtonCircle)}>
                <Text style={themed($playButtonLabel)}>PLAY{"\n"}DISCGOLF</Text>
              </View>
            </TouchableOpacity>
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault()
            navigation.getParent()?.navigate("CoursePicker")
          },
        })}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <CircleEllipsis color={focused ? colors.tint : colors.tintInactive} size={24} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <CircleUserRound color={focused ? colors.tint : colors.tintInactive} size={24} />
          ),
        }}
      />
    </Tab.Navigator>
  )
}

const $tabBar: ThemedStyle<ViewStyle> = ({ colors }) => ({
  backgroundColor: colors.background,
  borderTopColor: colors.transparent,
})

const $tabBarItem: ThemedStyle<ViewStyle> = ({ spacing }) => ({
  paddingTop: spacing.md,
})

const $tabBarLabel: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  fontSize: 12,
  fontFamily: typography.primary.medium,
  lineHeight: 16,
  color: colors.text,
})

const $playButtonWrapper: ThemedStyle<ViewStyle> = () => ({
  justifyContent: "center",
  alignItems: "center",
})

const $playButtonCircle: ThemedStyle<ViewStyle> = () => ({
  width: 100,
  height: 100,
  borderRadius: 50,
  backgroundColor: "#2E9E4C",
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 8,
  borderWidth: 2,
  borderColor: "#3DBB5F",
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 10,
})

const $playButtonLabel: ThemedStyle<TextStyle> = () => ({
  color: "white",
  fontSize: 13.94,
  fontWeight: "900",
  textAlign: "center",
  lineHeight: 16,
  letterSpacing: 0.3,
  textShadowColor: "rgba(0, 0, 0, 0.25)",
  textShadowOffset: { width: 0, height: 1 },
  textShadowRadius: 2,
})
