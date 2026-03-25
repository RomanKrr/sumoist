import { Text, View, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import React, { useState } from 'react'

const GoalParameters = () => {

    const [currentWeight, setCurrentWeight] = useState(70)

    const weightOptions = Array.from({ length: 71 }, (_, i) => 50 + i)

    return (
        <View className="flex-1 px-5 justify-center">

            <View className="items-center rounded-2xl mb-10 shadow-md">
                <Text className="text-2xl w-full font-semibold text-start mb-5">
                    Choose your desired weight (kg)
                </Text>

                <View className="rounded-xl overflow-hidden w-[90%] border border-neutral-200">
                    <Picker
                        selectedValue={currentWeight}
                        onValueChange={(itemValue) => setCurrentWeight(itemValue)}
                    >
                        {weightOptions.map((w) => (
                            <Picker.Item key={w} label={`${w}`} value={w} />
                        ))}
                    </Picker>
                </View>
            </View>

            <View>
                <Text className="text-[32px] font-semibold text-center mb-4">
                    Weight change speed
                </Text>

                <View className="flex-row justify-between w-full gap-2">

                    <TouchableOpacity className="flex-1 rounded-xl h-40 border border-gray-300 items-center justify-center">
                        <Text className="font-bold text-2xl text-black">
                            Slow
                        </Text>
                        <Text className="text-xl text-neutral-500">
                            Safe
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-1 rounded-xl h-40 border border-gray-300 items-center justify-center">
                        <Text className="font-bold text-2xl text-black">
                            Medium
                        </Text>
                        <Text className="text-xl text-neutral-500">
                            Balanced
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-1 rounded-xl h-40 border border-gray-300 items-center justify-center">
                        <Text className="font-bold text-2xl text-black">
                            Fast
                        </Text>
                        <Text className="text-xl text-neutral-500">
                            Aggressive
                        </Text>
                    </TouchableOpacity>

                </View>
            </View>

        </View>
    )
}

export default GoalParameters