import { View, Text } from 'react-native'
import React from 'react'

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
    <View className="w-full flex-row bg-transparent p-4 rounded-2xl border border-gray-400 gap-4">

      {/* Protein */}
      <View className="flex-1">
        <Text className="text-[16px] text-base font-semibold mb-1">
          Protein {protein}g
        </Text>

        <View className="w-full h-2 bg-gray-200 rounded-full">
          <View
            className="h-2 bg-primary rounded-full"
            style={{ width: `${proteinProgress * 100}%` }}
          />
        </View>
      </View>

      {/* Fats */}
      <View className="flex-1">
        <Text className="text-[16px] text-base font-semibold mb-1">
          Fats {fats}g
        </Text>

        <View className="w-full h-2 bg-gray-200 rounded-full">
          <View
            className="h-2 bg-green-200 rounded-full"
            style={{ width: `${fatsProgress * 100}%` }}
          />
        </View>
      </View>

      {/* Carbs */}
      <View className="flex-1">
        <Text className="text-[16px] text-base font-semibold mb-1">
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
  )
}

export default PfcTabBar