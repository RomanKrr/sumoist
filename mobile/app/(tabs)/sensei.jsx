import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import SafeScreen from '@/components/SafeScreen'
import Header from '@/components/Header'
import Ionicons from '@expo/vector-icons/build/Ionicons'


import { useAnalyzeImage } from '../../hooks/getImage'
import * as ImagePicker from 'expo-image-picker'
import * as ImageManipulator from 'expo-image-manipulator';

const Sensei = () => {
  const { mutate, isPending } = useAnalyzeImage();

  const handleScan = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission required");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 1, // не важливо тепер
      base64: false, // ❗️ВАЖЛИВО: вимикаємо
    });

    if (result.canceled) return;

    // 🔥 СТИСНЕННЯ
    const compressed = await ImageManipulator.manipulateAsync(
      result.assets[0].uri,
      [{ resize: { width: 500 } }], // 🔥 зменшуємо розмір
      {
        compress: 0.4, // 🔥 сильне стиснення
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      }
    );

    const base64Image = `data:image/jpeg;base64,${compressed.base64}`;

    console.log("SENDING IMAGE...");

    mutate(base64Image, {
      onSuccess: (data) => {
        console.log("AI RESULT:", data);
      },
      onError: (err) => {
        console.log("ERROR:", err);
      },
    });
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

          <Text className="text-center mx-3 text-[20px] italic">
            Focus on your food{"\n"} not the result
          </Text>

          <View className="w-[60px] h-[1px] bg-gray-300" />
        </View>

        <Image
          source={require("../../assets/images/foodScanner.png")}
          style={{ width: '100%', height: 350 }}
          contentFit="contain" />

        <Text className="text-center text-[16px] mt-4 px-2 font-interBold">
          Take a picture of your meal and let Sensei AI analyze it for you.
        </Text>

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