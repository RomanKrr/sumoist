// import { View, Text } from 'react-native'
// import React from 'react'
// import SafeScreen from '@/components/SafeScreen'
// import { Image } from 'expo-image'
// const Home = () => {
//   return (
//     <View className="flex-1 items-center justify-center p-4">
//       <Text>Discipline</Text>
//       <Text>Pursue the path of inner strength.</Text>
//       <Image
//         source={require("../../assets/images/arena.png")}
//         style={{ width: "150%", height: "100%" }}
//         contentFit='contain'
//       />
//       <Text>1340 {"\n"}kcal</Text>

//     </View>
//   )
// }

// export default Home


import { View, Text, useWindowDimensions, TouchableOpacity } from 'react-native'
import { Image } from 'expo-image'
import React from 'react'
import PfcTabBar from '@/components/PfcTabBar'
import Ionicons from '@expo/vector-icons/build/Ionicons'
import { Link } from 'expo-router'

const Home = () => {
  const { width } = useWindowDimensions()

  return (
    <View className="flex-1 items-center justify-start px-4">
      <View className="flex-row items-center justify-center w-full">
        <View className="w-[60px] h-[1px] bg-gray-300" />

        <Text className="mx-3 text-[25px] font-medium">
          Discipline - 1
        </Text>

        <View className="w-[60px] h-[1px] bg-gray-300" />
      </View>
      <Text className="italic text-[20px] mt-2">Pursue the path of inner strength.</Text>

      <View className='relative w-full items-center justify-center'>
        <Image
          source={require("../../assets/images/arena.png")}
          style={{
            width: width * 1.5,
            height: undefined,
            aspectRatio: 1.5
          }}
          contentFit="contain"
        />
        <Text className="absolute font-bold text-[27px] text-center bottom-50 left-50"
          style={{ zIndex: 10 }}
        >1,340 kcal</Text>
      </View>
      <PfcTabBar />
      <View className="w-full mt-auto py-6">
        <Link href="/pages/CreateMeal" asChild>
          <TouchableOpacity className='w-full items-center justify-center mt-4 py-3 bg-primary rounded-xl border border-[#960325]'>
            <View className="flex-row items-center">
              <Text className="text-[18px] text-white font-semibold">
                Add own Meal
              </Text>

              <Ionicons
                name="add"
                size={20}
                color="white"
                style={{ marginLeft: 8 }}
              />
            </View>
          </TouchableOpacity>
        </Link>
        <Link href="/pages/PreferenceScreen" asChild>
          <TouchableOpacity className='w-full items-center justify-center mt-4 py-3 bg-primary rounded-xl border border-[#960325]'>
            <View className="flex-row items-center">
              <Text className="text-[18px] text-white font-semibold">
                Go to Goal
              </Text>

              <Ionicons
                name="add"
                size={20}
                color="white"
                style={{ marginLeft: 8 }}
              />
            </View>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity className="w-full flex-row items-center justify-center mt-4 py-3 bg-transparent rounded-xl border border-accent shadow-md">
          <Text className="text-[18px] text-arccent font-semibold">
            Search For the Meal
          </Text>

          <Ionicons
            name="search"
            size={20}
            color="black"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Home