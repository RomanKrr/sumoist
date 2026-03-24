import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import GoalParameters from '../../components/GoalParameters'
import GoalChoose from '../../components/GoalChoose'
import Ionicons from '@expo/vector-icons/Ionicons'

const PreferenceScreen = () => {
    const [step, setStep] = useState(1)

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1">
                {step === 2 && (
                    <TouchableOpacity
                        className="absolute top-4 left-5 bg-primary rounded-xl py-3 px-4 z-10"
                        onPress={() => setStep(prev => Math.max(prev - 1, 1))}
                    >
                        <Ionicons name="arrow-back" size={20} color="white" />
                    </TouchableOpacity>
                )}

                {step === 1 ? <GoalChoose /> : <GoalParameters />}

                <TouchableOpacity
                    className="absolute bottom-6 right-5 bg-primary rounded-xl py-4 px-6"
                    onPress={() => setStep(prev => Math.min(prev + 1, 2))}
                >
                    <View className="flex-row items-center">
                        <Text className="text-white font-bold text-lg mr-2">
                            Next
                        </Text>
                        <Ionicons name="arrow-forward" size={20} color="white" />
                    </View>
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    )
}

export default PreferenceScreen

const styles = StyleSheet.create({})