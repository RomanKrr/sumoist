import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React from 'react'
import useSocialAuth from '@/hooks/useSocialAuth'
import { Image } from 'expo-image'

const AuthScreen = () => {
    const { loadingStrategy, handleSocialAuth } = useSocialAuth();

    return (
        <View className="px-8 flex-1 justify-center items-center bg-secondary">
            <Image
                source={require("../../assets/images/logo.png")}
                style={{ width: 200, height: 200, marginLeft: 20 }}
                contentFit="contain"
            />

            <View className='items-center m-4'>
                <Text className='text-center font-bold text-[27px]'>Welcome to the Way of {"\n"} the <Text className='text-primary font-bold'>SUMOIST</Text></Text>
                <Image
                    source={require("../../assets/images/line.png")}
                    style={{ width: 400, height: 50, marginLeft: 20 }}
                    contentFit="cover"
                />
                <Text className='text-xl italic'>Control. Balance. Strength.</Text>
            </View>
            <View className='gap-2 w-full mt-10'>
                <TouchableOpacity
                    onPress={() => handleSocialAuth("oauth_google")}
                    disabled={loadingStrategy !== null}
                    className='flex-row items-center justify-center bg-primary px-10 py-3 rounded-xl w-full'
                >
                    {loadingStrategy === "oauth_google" ? (
                        <ActivityIndicator size="small" color="#4285f4" />
                    ) : (
                        <Text className="text-base text-secondary font-medium">
                            Continue with Google
                        </Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => handleSocialAuth("oauth_apple")}
                    disabled={loadingStrategy !== null}
                    className="flex-row items-center justify-center bg-secondary px-10 py-3 border border-primary rounded-xl w-full"
                >
                    {loadingStrategy === "oauth_apple" ? (
                        <ActivityIndicator size="small" color="#4285f4" />
                    ) : (
                        <Text className='text-based text-primary font-medium'>
                            Continue with Apple
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default AuthScreen