import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'

const GoalChoose = () => {
    return (
        <View className="flex-1 p-4 items-center justify-start pt-10">
            <View className="items-center justify-center w-full mb-10">
                <Text className="text-2xl font-bold mb-6">
                    Select your goal
                </Text>
                <View className="w-[60px] h-[1px] bg-gray-300" />

                <Text className="mx-3 text-[15px] font-medium">
                    目標を選択してください
                </Text>

                <View className="w-[60px] h-[1px] bg-gray-300" />
            </View>

            <View className="w-full flex-row justify-between px-2">
                <TouchableOpacity className="bg-primary rounded-xl h-40 flex-1 mx-1 px-2 py-2 justify-start items-end">
                    <Text style={{ fontSize: 20 }} className="text-white font-bold mb-2">
                        Lose weight
                    </Text>
                    <Image
                        source={{ uri: 'https://via.placeholder.com/60' }}
                        style={{ width: 60, height: 60 }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

                <TouchableOpacity className="bg-gray-300 rounded-xl h-40 flex-1 mx-1 px-2 py-2 justify-start items-end">
                    <Text style={{ fontSize: 20 }} className="text-gray-700 font-bold mb-2">
                        Gain weight
                    </Text>
                    <Image
                        source={{ uri: 'https://via.placeholder.com/60' }}
                        style={{ width: 60, height: 60 }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

                <TouchableOpacity className="bg-gray-300 rounded-xl h-40 flex-1 mx-1 px-2 py-2 justify-start items-end">
                    <Text style={{ fontSize: 20 }} className="text-gray-700 font-bold mb-2">
                        Keep myself in shape
                    </Text>
                    <Image
                        source={{ uri: 'https://via.placeholder.com/60' }}
                        style={{ width: 60, height: 60 }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default GoalChoose

const styles = StyleSheet.create({})