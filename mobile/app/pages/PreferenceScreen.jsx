import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import GoalParameters from '../../components/GoalParameters'
import GoalChoose from '../../components/GoalChoose'
import Ionicons from '@expo/vector-icons/Ionicons'
import BasicInfoScreen from '../../components/BasicInfoScreen'

const PreferenceScreen = () => {
    const [step, setStep] = useState(1)

    const [weight, setWeight] = useState(70)
    const [height, setHeight] = useState(170)
    const [date, setDate] = useState(new Date())
    const [goal, setGoal] = useState(null)
    const [targetWeight, setTargetWeight] = useState(70)
    const [speed, setSpeed] = useState(null)
    return (
        <SafeAreaView className="flex-1">
            <View className="w-full h-[260px] absolute top-0 left-0">
                <Image
                    source={require('../../assets/images/preferenceHeader.png')}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                />
            </View>

            <View className="flex-1 mt-[25px]">
                {step > 1 && (
                    <TouchableOpacity
                        className="absolute top-0 left-5 z-10"
                        onPress={() => setStep(prev => Math.max(prev - 1, 1))}
                    >
                        <Ionicons name="arrow-back" size={35} color="black" />
                    </TouchableOpacity>
                )}

                {step === 1 && (
                    <BasicInfoScreen
                        weight={weight}
                        setWeight={setWeight}
                        height={height}
                        setHeight={setHeight}
                        date={date}
                        setDate={setDate}
                    />
                )}

                {step === 2 && (
                    <GoalChoose goal={goal} setGoal={setGoal} />
                )}

                {step === 3 && (
                    <GoalParameters
                        targetWeight={targetWeight}
                        setTargetWeight={setTargetWeight}
                        speed={speed}
                        setSpeed={setSpeed}
                    />
                )}


                <View className="absolute bottom-0 left-0 right-0 items-center justify-center gap-4">
                    <View className="flex-row justify-center mb-4 mt-2">
                        {[1, 2, 3].map(i => (
                            <View
                                key={i}
                                className={`w-3 h-3 rounded-full mx-1 ${step === i ? 'bg-primary' : 'bg-gray-300'
                                    }`}
                            />
                        ))}
                    </View>

                    <TouchableOpacity
                        className="w-[95%] bg-primary rounded-xl py-4 px-6"
                        onPress={() => setStep(prev => Math.min(prev + 1, 3))}
                    >
                        <View className="flex-row justify-center items-center">
                            <Text className="text-white font-bold text-lg mr-2">
                                Next
                            </Text>
                            <Ionicons name="arrow-forward" size={20} color="white" />
                        </View>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    )
}

export default PreferenceScreen

const styles = StyleSheet.create({})