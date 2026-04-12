import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'

const GoalChoose = ({ goal, setGoal }) => {
    return (
        <View className="flex-1 p-2 items-center justify-start pt-20">

            <View className="gap-4 items-center justify-center w-full mb-12">

                <Text className="text-[28px] font-bold">
                    Select your goal
                </Text>

            </View>

            <View className="w-full flex-row justify-between gap-2">

                <TouchableOpacity
                    onPress={() => setGoal("lose")}
                    className={`border rounded-xl p-2 h-80 flex-1 ${goal === "lose" ? "border-primary" : "border-gray-300"}`}
                >
                    <Image
                        source={require('../assets/images/lossPeep.png')}
                        style={{ width: "100%", height: "100%" }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setGoal("gain")}
                    className={`border rounded-xl p-2 h-80 flex-1 ${goal === "gain" ? "border-primary" : "border-gray-300"}`}
                >
                    <Image
                        source={require('../assets/images/gainPeep.png')}
                        style={{ width: "100%", height: "100%" }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setGoal("maintain")}
                    className={`border rounded-xl p-2 h-80 flex-1 ${goal === "maintain" ? "border-primary" : "border-gray-300"}`}
                >
                    <Image
                        source={require('../assets/images/stayPeep.png')}
                        style={{ width: "100%", height: "100%" }}
                        resizeMode="contain"
                    />
                </TouchableOpacity>

            </View>

        </View>
    )
}

export default GoalChoose