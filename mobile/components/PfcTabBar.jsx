import { View, Text, Touchable, TouchableOpacity } from 'react-native'
import { Link } from 'expo-router'

const PfcTabBar = () => {
  const protein = 84
  const fats = 50
  const carbs = 200

  const proteinGoal = 120
  const fatsGoal = 70
  const carbsGoal = 250

  const proteinProgress = protein / proteinGoal
  const fatsProgress = fats / fatsGoal
  const carbsProgress = carbs / carbsGoal

  return (
    <Link href="/pages/todayMeals" asChild>
      <TouchableOpacity activeOpacity={0.8}>
        <View className="w-full flex-row h-[90px] bg-white/50  p-4 rounded-2xl border border-gray-400" >

          <View className="flex-1 h-full items-center justify-center gap-3">
            <Text className="text-[18px] font-interMedium text-start w-full">
              Protein {protein}g
            </Text>

            <View className="w-full h-2 bg-gray-200 rounded-full">
              <View
                className="h-2 bg-primary rounded-full"
                style={{ width: `${proteinProgress * 100}%` }}
              />
            </View>
          </View>

          <View className="w-[1px] h-full bg-gray-300 mx-2" />

          <View className="flex-1 h-full items-center justify-center gap-3">
            <Text className="text-[18px] font-interMedium text-start w-full">
              Fats {fats}g
            </Text>

            <View className="w-full h-2 bg-gray-200 rounded-full">
              <View
                className="h-2 bg-green-400 rounded-full"
                style={{ width: `${fatsProgress * 100}%` }}
              />
            </View>
          </View>

          <View className="w-[1px] h-full bg-gray-300 mx-2" />

          <View className="flex-1 h-full items-center justify-center gap-3">
            <Text className="text-[18px] font-interMedium text-start w-full">
              Carbs {carbs}g
            </Text>

            <View className="w-full h-2 bg-gray-200 rounded-full">
              <View
                className="h-2 bg-[#123256] rounded-full"
                style={{ width: `${carbsProgress * 100}%` }}
              />
            </View>
          </View>

        </View>
      </TouchableOpacity>
    </Link>
  )
}

export default PfcTabBar