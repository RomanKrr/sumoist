import { View, Text } from "react-native"
import { Image } from "expo-image"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { Ionicons } from "@expo/vector-icons"
import { Link } from 'expo-router'

const Header = () => {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={{ paddingTop: insets.top }}
      className="flex-row items-center justify-between p-4 bg-transparent"
    >
      <View style={{ width: 40 }} />


      <View className="flex-row items-center">
        <Text className="text-black font-interBold text-[30px]">
          SUMOIST
        </Text>
        <Image
          source={require("../assets/images/logo.png")}
          style={{ width: 60, height: 60, marginLeft: 8 }}
          contentFit="contain"
        />
      </View>

      <Link href="/pages/Notification" asChild>

        <Ionicons name="notifications" size={35} color="black" />
      </Link>
    </View>
  )
}

export default Header