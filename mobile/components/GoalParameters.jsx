import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import { Picker } from '@react-native-picker/picker'
import React, { useState } from 'react'

const GoalParameters = () => {
    const [selectedLanguage, setSelectedLanguage] = useState();

    return (
        <View className="flex-1 items-center justify-center">
            <TouchableOpacity className="bg-primary rounded-xl py-4 px-6 mb-4 w-full" >
                <Text className="text-black font-bold text-lg">Choose your desired weight(kg)</Text>
                <Picker >
                    <Picker.Item label="80" value="80" />
                    <Picker.Item label="85" value="85" />
                    <Picker.Item label="90" value="90" />
                    <Picker.Item label="95" value="95" />
                    <Picker.Item label="100" value="100" />
                    <Picker.Item label="105" value="105" />
                    <Picker.Item label="110" value="110" />
                </Picker>
            </TouchableOpacity>
        </View>
    )
}

export default GoalParameters

const styles = StyleSheet.create({});