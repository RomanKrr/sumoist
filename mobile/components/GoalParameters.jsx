import { Text, View, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import React from 'react'

const GoalParameters = ({
    targetWeight,
    setTargetWeight,
    speed,
    setSpeed
}) => {

    const weightOptions = Array.from({ length: 71 }, (_, i) => 50 + i)

    return (
        <View className="flex-1 px-5 justify-center">

            <View className="items-center rounded-2xl mb-10 shadow-md">

                <Text className="text-2xl w-full font-semibold text-start mb-5">
                    Choose your desired weight (kg)
                </Text>

                <View className="rounded-xl overflow-hidden w-[90%] border border-neutral-200">
                    <Picker
                        selectedValue={targetWeight}
                        onValueChange={setTargetWeight}
                    >
                        {weightOptions.map(w => (
                            <Picker.Item key={w} label={`${w}`} value={w} />
                        ))}
                    </Picker>
                </View>

            </View>

            <Text className="text-[32px] font-semibold text-center mb-4">
                Weight change speed
            </Text>

            <View className="flex-row justify-between w-full gap-2">

                <TouchableOpacity
                    onPress={() => setSpeed("slow")}
                    className={`flex-1 rounded-xl h-40 border items-center justify-center ${speed === "slow" ? "border-primary" : "border-gray-300"}`}
                >
                    <Text className="font-bold text-2xl">Slow</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setSpeed("medium")}
                    className={`flex-1 rounded-xl h-40 border items-center justify-center ${speed === "medium" ? "border-primary" : "border-gray-300"}`}
                >
                    <Text className="font-bold text-2xl">Medium</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setSpeed("fast")}
                    className={`flex-1 rounded-xl h-40 border items-center justify-center ${speed === "fast" ? "border-primary" : "border-gray-300"}`}
                >
                    <Text className="font-bold text-2xl">Fast</Text>
                </TouchableOpacity>

            </View>

        </View>
    )
}

export default GoalParameters