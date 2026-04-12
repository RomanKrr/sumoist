import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'

const GoalChoose = ({ goal, setGoal }) => {
    return (
        <View className="flex-1 p-2 items-center justify-start pt-20">

            {/* TITLE BLOCK */}
            <View className="gap-4 items-center justify-center w-full mb-12">

                <Text className="text-[28px] font-bold">
                    Select your goal
                </Text>

                {/* 👇 ТВОЯ ОРИГІНАЛЬНА СМУЖКА + ЯПОНСЬКИЙ ТЕКСТ */}
                <View className="flex-row items-center justify-center w-full">
                    <View className="w-[60px] h-[1px] bg-gray-300" />

                    <Text className="mx-3 text-[16px] font-medium">
                        目標を選択してください
                    </Text>

                    <View className="w-[60px] h-[1px] bg-gray-300" />
                </View>

            </View>

            {/* OPTIONS */}
            <View className="w-full flex-row justify-between gap-2">

                {/* LOSE */}
                <TouchableOpacity
                    onPress={() => setGoal("lose")}
                    className={`bg-transparent border rounded-xl p-2 h-80 flex-1 ${
                        goal === "lose" ? "border-primary" : "border-gray-300"
                    }`}
                >
                    <View className="flex-1"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.5,
                            shadowRadius: 6,
                            elevation: 6,
                        }}
                    >
                        <Image
                            source={require('../assets/images/lossPeep.png')}
                            style={{ width: "100%", height: "100%" }}
                            resizeMode="contain"
                        />
                    </View>

                    <View className="flex-1 w-full items-center justify-center gap-2">
                        <Text style={{ fontSize: 24 }} className="text-center w-full text-gray-700 font-bold">
                            Lose{'\n'}weight
                        </Text>
                        <Text className="text-center text-[16px] text-gray-700 font-medium">
                            Burn fat and cut down
                        </Text>
                    </View>
                </TouchableOpacity>

                {/* GAIN */}
                <TouchableOpacity
                    onPress={() => setGoal("gain")}
                    className={`bg-transparent border rounded-xl p-2 h-80 flex-1 ${
                        goal === "gain" ? "border-primary" : "border-gray-300"
                    }`}
                >
                    <View className="flex-1"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.5,
                            shadowRadius: 6,
                            elevation: 6,
                        }}
                    >
                        <Image
                            source={require('../assets/images/gainPeep.png')}
                            style={{ width: "100%", height: "100%" }}
                            resizeMode="contain"
                        />
                    </View>

                    <View className="flex-1 w-full items-center justify-center gap-2">
                        <Text style={{ fontSize: 24 }} className="text-center w-full text-gray-700 font-bold">
                            Gain{'\n'}Muscle
                        </Text>
                        <Text className="text-center text-[16px] text-gray-700 font-medium">
                            Build strength and size
                        </Text>
                    </View>
                </TouchableOpacity>

                {/* MAINTAIN */}
                <TouchableOpacity
                    onPress={() => setGoal("maintain")}
                    className={`bg-transparent border rounded-xl p-2 h-80 flex-1 ${
                        goal === "maintain" ? "border-primary" : "border-gray-300"
                    }`}
                >
                    <View className="flex-1"
                        style={{
                            shadowColor: "#000",
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.5,
                            shadowRadius: 6,
                            elevation: 6,
                        }}
                    >
                        <Image
                            source={require('../assets/images/stayPeep.png')}
                            style={{ width: "100%", height: "100%" }}
                            resizeMode="contain"
                        />
                    </View>

                    <View className="flex-1 w-full items-center justify-center gap-2">
                        <Text style={{ fontSize: 24 }} className="text-center text-gray-700 font-bold">
                            Stay{'\n'}Fit
                        </Text>
                        <Text className="text-center text-[16px] text-gray-700 font-medium">
                            Maintain your current weight
                        </Text>
                    </View>
                </TouchableOpacity>

            </View>

            {/* FOOTER TEXT (ВАЖЛИВО — ТИ ЙОГО ПРОСИВ) */}
            <Text className="text-primary mt-10 text-[16px] font-medium">
                Forge a path and follow it with strength.
            </Text>

        </View>
    )
}

export default GoalChoose