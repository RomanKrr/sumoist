import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import PfcTabBar from '@/components/PfcTabBar'
import { Ionicons } from '@expo/vector-icons'
import { Calendar } from 'react-native-calendars'
import getAllMeals from '../../hooks/getAllMeals'
import { useApi } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

const todayMeals = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())

  const formatDate = (date) => {
    const options = { day: 'numeric', month: 'long' }
    return date.toLocaleDateString('en-US', options)
  }

  const handleSelectDate = (day) => {
    setSelectedDate(new Date(day.dateString))
    setModalVisible(false)
  }


  const formattedDate = selectedDate.toISOString().split('T')[0];

  const { data: meals, isLoading } = useQuery({
    queryKey: ["meals", formattedDate],
    queryFn: async () => {
      const { data } = await api.get(`/user/dishes/by-date?date=${formattedDate}`);
      console.log("API RESPONSE:", data); // 👈 дивишся в консолі
      return data;
    },
  });

  return (
    <SafeAreaView className="flex-1">
      <View className="flex-1 px-4">

        <View className="flex-row items-center justify-between mt-4 mb-6">
          <Text className="text-[24px] font-bold">Today Meals</Text>

          <TouchableOpacity
            className="flex-row items-center p-2 border border-gray-300 rounded-lg"
            onPress={() => setModalVisible(true)}
          >
            <Text className="text-[18px] font-medium mr-2">{formatDate(selectedDate)}</Text>
            <Ionicons name="chevron-down" size={20} color="black" />
          </TouchableOpacity>
        </View>

        <PfcTabBar />

        <View className="mt-6 flex-1">
          <Text className="text-[16px] text-gray-500 mb-2">Meals for {formatDate(selectedDate)}:</Text>
          <View className="flex-1 border border-gray-200 rounded-xl p-4 justify-center items-center">
            {/* <Text className="text-gray-400">No meals added yet</Text> */}

            <View className="flex-1 border border-gray-200 rounded-xl p-4">
  {isLoading ? (
    <Text>Loading...</Text>
  ) : meals?.length > 0 ? (
    meals.map((meal) => (
      <Text key={meal._id} className="mb-2">
        {meal.name} - {meal.calories} kcal
      </Text>
    ))
  ) : (
    <View className="flex-1 justify-center items-center">
      <Text className="text-gray-400">No meals added yet</Text>
    </View>
  )}
</View>

          </View>
        </View>

        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View className="flex-1 bg-gray-200/60 justify-center items-center">
            <View className="bg-white w-[90%] rounded-xl p-4">

              <Text className="text-[18px] font-bold mb-4 text-center">Select Date</Text>

              <Calendar
                onDayPress={handleSelectDate}
                markedDates={{
                  [selectedDate.toISOString().split('T')[0]]: { selected: true, selectedColor: '#960325' }
                }}
                theme={{
                  todayTextColor: '#960325',
                  arrowColor: '#960325',
                  monthTextColor: '#000',
                  textDayFontSize: 16,
                  textMonthFontSize: 18,
                  textDayHeaderFontSize: 14,
                }}
              />

              <TouchableOpacity
                className="mt-4 py-2 bg-gray-200 rounded-lg items-center"
                onPress={() => setModalVisible(false)}
              >
                <Text className="text-[16px] font-medium">Cancel</Text>
              </TouchableOpacity>

            </View>
          </View>
        </Modal>

      </View>
    </SafeAreaView>
  )
}

export default todayMeals

const styles = StyleSheet.create({})