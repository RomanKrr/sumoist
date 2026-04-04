import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons'

const settings = [
    {
        title: "Change Goal",
        icon: "flag-outline",
    },
    {
        title: "App Settings",
        icon: "settings-outline",
    },
    {
        title: "Notifications",
        icon: "notifications-outline",
    },
    {
        title: "Privacy",
        icon: "lock-closed-outline",
    },
]

const SettingsMenu = ({ signOut }) => {
    console.log(signOut)
    return (
        <View className="w-full mt-6">
            <View className="rounded-2xl overflow-hidden">
                {settings.map((item, index) => (
                    <View key={index}>
                        <TouchableOpacity
                            className="flex-row items-center px-4 h-[56px] bg-transparent"
                            activeOpacity={0.7}
                        >
                            <Ionicons name={item.icon} size={22} color="#5d0016" />

                            <Text className="ml-3 flex-1 text-[16px] font-medium text-black">
                                {item.title}
                            </Text>

                            <Ionicons name="chevron-forward" size={20} color="#999" />
                        </TouchableOpacity>

                        {index !== settings.length - 1 && (
                            <View className="h-[1px] bg-gray-300 w-full" />
                        )}
                    </View>
                ))}

            </View>

            {settings.map((_, index) => (
                index !== 0 && (
                    <View
                        key={index}
                        className="h-[1px] bg-gray-300 w-full"
                        style={{ top: index * 56 }}
                    />
                )
            ))}

            <TouchableOpacity
                onPress={signOut}
                className="mt-6 flex-row items-center justify-center py-4 rounded-2xl border border-red-400 bg-red-50"
            >
                <Ionicons name="log-out-outline" size={20} color="#b91c1c" />

                <Text className="ml-2 text-[16px] font-semibold text-red-600">
                    Log Out
                </Text>
            </TouchableOpacity>

        </View>
    )
}

export default SettingsMenu