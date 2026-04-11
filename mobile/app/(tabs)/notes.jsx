import { View, Text, Image, TextInput, ScrollView } from 'react-native'
import React from 'react'
import MealCard from '../../components/MealCard'
import getAllMeals from '../../hooks/getAllMeals'
import { Ionicons } from '@expo/vector-icons'
import { useApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const Notes = () => {
  const api = useApi();

  const { data: meals, isLoading, error, isError } = useQuery({
    queryKey: ["meals"],
    queryFn: async () => {
      const { data } = await api.get("/user/dishes");
      return data;
    },
  });
  // const { data: meals, isLoading, error, isError } = getAllMeals()
  // console.log(meals)

  return (
    <View className="flex-1 items-center justify-start px-4">
      <Image
        source={require("../../assets/images/preferenceHeader.png")}
        style={{ width: '100%', height: 200, marginTop: -10 }}
        contentFit="contain"
      />

      <Text className="text-[28px] font-interBold mb-2 -mt-20">
        Rice is the power of Life
      </Text>

      <View className="flex-row items-center justify-center w-full">
        <View className="w-[60px] h-[1px] bg-gray-300" />

        <Text className="mx-3 text-[16px] font-interMedium">
          米は生命の力である
        </Text>

        <View className="w-[60px] h-[1px] bg-gray-300" />
      </View>

      {/* wjrefowjfejfiowejf */}

      <View
        className="flex-row items-center rounded-xl px-3 py-2 mt-4 h-16"
        style={{
          backgroundColor: 'rgba(255,255,255,0.7)',
          borderWidth: 1,
          borderColor: 'rgba(0,0,0,0.05)',
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 6,
          elevation: 3,
        }}
      >
        <Ionicons
          name="search"
          size={20}
          color="#555"
          style={{ marginRight: 6 }}
        />

        <TextInput
          placeholder="Search meals..."
          placeholderTextColor="#999"
          className="flex-1 text-[16px]"
        />
      </View>

      {/* lrevgjreoigjorei */}

      <Text className="text-[18px] text-left w-full font-interBold my-4">
        Recent Meals
      </Text>

      {isLoading && <Text>Loading...</Text>}
      {isError && <Text>Error: {error.message}</Text>}

      <ScrollView className='w-full'>
        {meals?.map((meal) => (
          <MealCard key={meal._id} meal={meal} />
        ))}
      </ScrollView>
    </View>
  )
}

export default Notes