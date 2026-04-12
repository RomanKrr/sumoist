import { StyleSheet, Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useDeleteMeal from '../hooks/deleteMeal'
import Alert from 'react-native/Libraries/Alert/Alert';

const MealCard = ({ meal }) => {
    const deleteMeal = useDeleteMeal();

    return (
        <View style={{
            shadowColor: "#000",
            shadowOpacity: 0.2,
            shadowRadius: 3,
            shadowOffset: { width: 0, height: 2 },
            elevation: 3,
        }}>
            <View className="p-4 bg-white rounded-lg mb-4 border border-gray-300 flex-row items-center justify-between">
                <View className='gap-1'>
                    <Text className='font-interBold text-lg'>{meal.name}</Text>
                    <Text className='font-interMedium text-gray-700'>{meal.grams}g | {meal.calories} cal</Text>
                </View>
                <View className='flex-row gap-2'>
                    <Ionicons name="pencil" size={24} color="gray" />
                    <Ionicons name="trash" size={24} color="red" onPress={() => {
                        Alert.alert(
                            "Delete meal",
                            "Are you sure?",
                            [
                                { text: "Cancel" },
                                { text: "Delete", onPress: () => deleteMeal.mutate(meal) }
                            ]
                        );
                    }} />
                </View>
            </View>
        </View>
    )
}

export default MealCard

const styles = StyleSheet.create({})