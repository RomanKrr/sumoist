import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native'
import React, { useState } from 'react'
import { Picker } from '@react-native-picker/picker'
import DateTimePicker from '@react-native-community/datetimepicker'

const BasicInfoScreen = () => {
    const [weight, setWeight] = useState(70)
    const [height, setHeight] = useState(170)

    const [date, setDate] = useState(new Date())
    const [tempDate, setTempDate] = useState(new Date()) 
    const [showDate, setShowDate] = useState(false)

    const weightOptions = Array.from({ length: 111 }, (_, i) => 40 + i)
    const heightOptions = Array.from({ length: 81 }, (_, i) => 140 + i)

    return (
        <View className="flex-1 px-6 justify-center">

            {/* TITLE */}
            <Text className="text-3xl font-bold mb-10">
                Tell us about yourself
            </Text>

            {/* WEIGHT + HEIGHT */}
            <View className="flex-row w-full mb-12">
                <View className="flex-1 mr-2">
                    <Text className="text-lg font-semibold mb-2">Weight</Text>
                    <View
                        className="border border-gray-300 rounded-2xl"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: 0.8,
                            shadowRadius: 8,
                            elevation: 8,
                        }}
                    >
                        <Picker selectedValue={weight} onValueChange={setWeight}>
                            {weightOptions.map(w => (
                                <Picker.Item key={w} label={`${w} kg`} value={w} />
                            ))}
                        </Picker>
                    </View>
                </View>

                <View className="flex-1 ml-2">
                    <Text className="text-lg font-semibold mb-2">Height</Text>
                    <View className="border border-gray-300 rounded-2xl"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 6 },
                            shadowOpacity: 0.8,
                            shadowRadius: 8,
                            elevation: 8,
                        }}>
                        <Picker selectedValue={height} onValueChange={setHeight}>
                            {heightOptions.map(h => (
                                <Picker.Item key={h} label={`${h} cm`} value={h} />
                            ))}
                        </Picker>
                    </View>
                </View>
            </View>

            <View className="mb-8">
                <Text className="text-lg font-semibold mb-2">
                    Date of birth
                </Text>

                <TouchableOpacity
                    className="border border-gray-300 rounded-2xl p-4"
                    onPress={() => {
                        setTempDate(date)
                        setShowDate(true)
                    }}
                    style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.8,
                        shadowRadius: 7,
                        elevation: 8,
                    }}
                >
                    <Text>{date.toDateString()}</Text>
                </TouchableOpacity>
            </View>

            {/* MODAL */}
            <Modal transparent animationType="fade" visible={showDate}>
                <Pressable
                    className="flex-1 bg-black/40 justify-center items-center"
                    onPress={() => setShowDate(false)} 
                >
                    <Pressable
                        className="bg-[#e0e0e0]  w-[90%] rounded-3xl p-5"
                        onPress={() => { }} 
                    >

                        <Text className="text-lg font-bold text-center mb-4">
                            Select your birth date
                        </Text>

                        <DateTimePicker
                            value={tempDate}
                            mode="date"
                            display="spinner"
                            onChange={(e, selectedDate) => {
                                if (selectedDate) setTempDate(selectedDate)
                            }}
                        />

                        <View className="flex-row justify-between mt-5">

                            <TouchableOpacity
                                className="flex-1 mr-2 py-3 rounded-xl bg-gray-200"
                                onPress={() => setShowDate(false)}
                            >
                                <Text className="text-center font-semibold">
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                className="flex-1 ml-2 py-3 rounded-xl bg-primary"
                                onPress={() => {
                                    setDate(tempDate) 
                                    setShowDate(false)
                                }}
                            >
                                <Text className="text-center text-white font-semibold">
                                    Confirm
                                </Text>
                            </TouchableOpacity>

                        </View>

                    </Pressable>
                </Pressable>
            </Modal>

        </View>
    )
}

export default BasicInfoScreen