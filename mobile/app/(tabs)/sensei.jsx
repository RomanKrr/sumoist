import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import SafeScreen from '@/components/SafeScreen'
import Header from '@/components/Header'
import Ionicons from '@expo/vector-icons/build/Ionicons'
import { useState } from 'react'

import { useAnalyzeImage } from '../../hooks/getImage'
import * as ImagePicker from 'expo-image-picker'
import * as ImageManipulator from 'expo-image-manipulator';
import { uploadToCloudinary } from '../../lib/uploadToCloudinary';



const Sensei = () => {
  const { mutate, isPending } = useAnalyzeImage();

  const [image, setImage] = useState(null);
  const [meal, setMeal] = useState(null);

  const handleScan = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return;

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });

    if (result.canceled) return;

    const imageUri = result.assets[0].uri;

    setImage(imageUri);

    const compressed = await ImageManipulator.manipulateAsync(
      imageUri,
      [{ resize: { width: 600 } }],
      {
        compress: 0.5,
        format: ImageManipulator.SaveFormat.JPEG,
      }
    );

    console.log("Compressed URI:", compressed.uri);

    const imageUrl = await uploadToCloudinary(compressed.uri);

    // const imageUrl = await uploadToCloudinary(imageUri);

    mutate(
      { imageUrl },
      {
        onSuccess: (data) => {
          console.log("AI RESULT:", data);

          setMeal(data);
        },
        onError: (err) => {
          console.log("ERROR:", err?.response?.data || err.message);
        },
      }
    );
  };


  return (
    <SafeScreen>
      <View className='flex-1 items-center justify-start px-4 relative'>
        <Image
          source={require("../../assets/images/preferenceHeader.png")}
          style={{ width: '100%', height: 200, marginTop: -10 }}
          contentFit="contain"
        />
        <Text className="text-[28px] font-interBold mb-2 -mt-20 text-center">
          Sensei AI
        </Text>

        <View className="flex-row items-center justify-center w-full">
          <View className="w-[60px] h-[1px] bg-gray-300" />

          <Text className="text-center mt-2 text-[18px] italic">
            {meal ? "Meal was recognized 🍱" : "Focus on your food\nnot the result"}
          </Text>


          <View className="w-[60px] h-[1px] bg-gray-300" />
        </View>

        <Image
          source={
            image
              ? { uri: image } 
              : require("../../assets/images/foodScanner.png")
          }
          style={{ width: '100%', height: 300, marginTop: 20 }}
          resizeMode="contain"
        />

        <Text className="text-center text-[16px] mt-4 px-2 font-interBold">
          Take a picture of your meal and let Sensei AI analyze it for you.
        </Text>

        {meal && (
          <View className="mt-4 items-center">
            <Text className="text-[20px] font-bold">
              {meal.name}
            </Text>

            <Text className="text-[16px] mt-1">
              🔥 Calories: {meal.calories}
            </Text>

            <Text className="text-[16px]">
              🥩 Protein: {meal.protein}g
            </Text>

            <Text className="text-[16px]">
              🥑 Fat: {meal.fat}g
            </Text>

            <Text className="text-[16px]">
              🍞 Carbs: {meal.carbs}g
            </Text>
          </View>
        )}

        <TouchableOpacity
          onPress={handleScan}
          className='w-full items-center justify-center mt-4 py-3 absolute bottom-4 bg-primary rounded-xl border border-[#960325]'
        >
          <View className="flex-row items-center">
            <Text className="text-[18px] text-white font-semibold">
              {isPending ? "Scanning..." : "Scan your Meal"}
            </Text>


            <Ionicons
              name="camera"
              size={25}
              color="white"
              style={{ marginLeft: 8 }}
            />
          </View>
        </TouchableOpacity>
      </View>
    </SafeScreen>
  )
}

export default Sensei