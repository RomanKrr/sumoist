import { View, Text } from 'react-native'
import React from 'react'

const GoalTab = () => {
    const currentWeight = 60
    const goalWeight = 70

    const progress = currentWeight / goalWeight

    return (
        <View className="w-full bg-transparent p-3 rounded-2xl border border-gray-400">

            <View className="flex-row items-center justify-between mb-4">

                <View className="flex-1 items-center">
                    <Text className="text-3xl font-semibold">2,200 <Text className='text-[18px] text-gray-500'>kcal/day</Text></Text>
                </View>

                <View className="w-[1px] h-10 bg-gray-300" />

                <View className="flex-1 items-center">
                    <Text className="text-2xl font-semibold">Goal {goalWeight}kg</Text>
                </View>

            </View>

            <View>
                <View className="w-full h-2 bg-gray-300 rounded-full">
                    <View
                        className="h-2 bg-primary rounded-full"
                        style={{ width: `${progress * 100}%` }}
                    />
                </View>

                <Text className=" text-sm text-gray-500 mt-2">
                    {currentWeight}kg / {goalWeight}kg
                </Text>
            </View>

        </View>
    )
}

export default GoalTab