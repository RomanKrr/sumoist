import { StyleSheet, Text, View, Image, Switch, TouchableOpacity } from 'react-native'
import Header from '@/components/Header'
import { useState } from 'react'
import Ionicons from '@expo/vector-icons/Ionicons'
import { Link } from 'expo-router'

const Notification = () => {
  const [isEnabled, setIsEnabled] = useState(false)
  const toggleSwitch = () => setIsEnabled(previousState => !previousState)

  return (
    <View className="flex-1 relative">

      <Link href="/" asChild>
        <TouchableOpacity
          className="absolute top-[60px] left-5 z-10"
        >
          <Ionicons name="arrow-back" size={35} color="black" />
        </TouchableOpacity>
      </Link>

      <Header />
      <Image
        source={require("../../assets/images/preferenceHeader.png")}
        style={{ width: '100%', height: 200 }}
        contentFit="contain"
      />

      <Text className="text-[28px] font-interBold mb-2 -mt-20 text-center">
        Notification center
      </Text>

      <View className="flex-row items-center justify-center w-full">
        <View className="w-[60px] h-[1px] bg-gray-300" />

        <Text className="mx-3 text-[22px] italic">
          Control your notifications
        </Text>

        <View className="w-[60px] h-[1px] bg-gray-300" />
      </View>

      <View className="mt-6 p-4">
        <View className="flex-row justify-between items-center pl-2 py-4 mb-3"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: '#d1d5db',
          }}>
          <Text className="text-[18px] font-interMedium">
            Send me reminders to take my meals
          </Text>
          <Switch
            style={{ transform: [{ scaleX: 0.9 }, { scaleY: 0.8 }] }}
            trackColor={{ false: "#ccc", true: "#BC002D" }}
            thumbColor={isEnabled ? "#f4f3f4" : "#f4f3f4"}
            ios_backgroundColor="#ccc"
            onValueChange={toggleSwitch}
            value={isEnabled}
          />
        </View>

        <Text className="text-gray-500 text-[14px]">
          You will receive notifications reminding you to have breakfast, lunch, and dinner.
        </Text>
      </View>
    </View>
  )
}

export default Notification

const styles = StyleSheet.create({})