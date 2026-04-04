import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Header from '@/components/Header'
import useCreateMeal from '../../hooks/createMeal'
import getAllMeals from '../../hooks/getAllMeals'

const CreateMeal = () => {
    const [name, setName] = useState('')
    const [grams, setGrams] = useState('')
    const [calories, setCalories] = useState('')
    const [protein, setProtein] = useState('')
    const [fat, setFat] = useState('')
    const [carbs, setCarbs] = useState('')
    const [notes, setNotes] = useState('')

    const { data: meals, isLoading, error, isError } = getAllMeals()
    console.log(meals)
    
    const { mutate, isPending } = useCreateMeal()

    const handleSave = () => {
        if (!name || !grams || !calories || !protein || !fat || !carbs) {
            alert('Fill all fields!')
            return
        }

        mutate(
            {
                name,
                grams: Number(grams),
                calories: Number(calories),
                protein: Number(protein),
                fat: Number(fat),
                carbs: Number(carbs),
                notes
            },
            {
                onSuccess: () => {
                    alert('Meal created!')

                    setName('')
                    setGrams('')
                    setCalories('')
                    setProtein('')
                    setFat('')
                    setCarbs('')
                    setNotes('')
                },
                onError: (error) => {
                    console.log(error)
                    alert('Error creating meal')
                }
            }
        )
    }

    return (
        <ScrollView className="flex-1"
            keyboardDismissMode='on-drag'>
            <Header />
            <View className="px-6 py-4">
                <Text className="text-2xl font-bold mb-4 text-primary">
                    Add a New Meal
                </Text>

                <Text className="text-lg font-semibold mb-1">Meal Name</Text>
                <TextInput
                    placeholder="Enter meal name"
                    value={name}
                    onChangeText={setName}
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
                />

                <Text className="text-lg font-semibold mb-1">Grams</Text>
                <TextInput
                    placeholder="Enter grams"
                    value={grams}
                    onChangeText={setGrams}
                    keyboardType="numeric"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
                />

                <Text className="text-lg font-semibold mb-1">Calories</Text>
                <TextInput
                    placeholder="Enter calories"
                    value={calories}
                    onChangeText={setCalories}
                    keyboardType="numeric"
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
                />

                <Text className="text-lg font-semibold mb-1">Notes</Text>
                <TextInput
                    placeholder="Enter notes"
                    multiline={true}
                    value={notes}
                    onChangeText={setNotes}
                    className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
                />

                <View className="flex-row justify-between space-x-2 mb-4 gap-2">
                    <View className="flex-1">
                        <Text className="text-lg font-semibold mb-1">Protein</Text>
                        <TextInput
                            value={protein}
                            onChangeText={setProtein}
                            keyboardType="numeric"
                            className="border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </View>

                    <View className="flex-1">
                        <Text className="text-lg font-semibold mb-1">Fat</Text>
                        <TextInput
                            value={fat}
                            onChangeText={setFat}
                            keyboardType="numeric"
                            className="border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </View>

                    <View className="flex-1">
                        <Text className="text-lg font-semibold mb-1">Carbs</Text>
                        <TextInput
                            value={carbs}
                            onChangeText={setCarbs}
                            keyboardType="numeric"
                            className="border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </View>
                </View>

                <TouchableOpacity
                    onPress={handleSave}
                    disabled={isPending}
                    className="bg-primary rounded-xl py-4 items-center"
                >
                    <Text className="text-white font-bold text-lg">
                        {isPending ? 'Saving...' : 'Save Meal'}
                    </Text>
                </TouchableOpacity>
            </View>

        </ScrollView>
    )
}

export default CreateMeal

// import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native'
// import React, { useState } from 'react'
// import Header from '@/components/Header'

// const CreateMeal = () => {
//     const [name, setName] = useState('')
//     const [grams, setGrams] = useState('')
//     const [calories, setCalories] = useState('')
//     const [protein, setProtein] = useState('')
//     const [fats, setFats] = useState('')
//     const [carbs, setCarbs] = useState('')

//     const handleSave = () => {
//         console.log({ name, grams, calories, protein, fats, carbs })
//         alert('Meal saved!')
//     }

//     return (
//         <ScrollView className="flex-1">
//             <Header />
//             <View className="px-6 py-4">
//                 <Text className="text-2xl font-bold mb-4 text-primary">Add a New Meal</Text>

//                 <Text className="text-lg font-semibold mb-1">Meal Name</Text>
//                 <TextInput
//                     placeholder="Enter meal name"
//                     value={name}
//                     onChangeText={setName}
//                     className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
//                 />

//                 <Text className="text-lg font-semibold mb-1">Grams</Text>
//                 <TextInput
//                     placeholder="Enter weight in grams"
//                     value={grams}
//                     onChangeText={setGrams}
//                     keyboardType="numeric"
//                     className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
//                 />

//                 <Text className="text-lg font-semibold mb-1">Calories (kcal)</Text>
//                 <TextInput
//                     placeholder="Enter calories"
//                     value={calories}
//                     onChangeText={setCalories}
//                     keyboardType="numeric"
//                     className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
//                 />

//                 <View className="flex-row justify-between space-x-2 mb-4">
//                     <View className="flex-1">
//                         <Text className="text-lg font-semibold mb-1">Protein (g)</Text>
//                         <TextInput
//                             placeholder="Protein"
//                             value={protein}
//                             onChangeText={setProtein}
//                             keyboardType="numeric"
//                             className="border border-gray-300 rounded-xl px-4 py-3"
//                         />
//                     </View>
//                     <View className="flex-1">
//                         <Text className="text-lg font-semibold mb-1">Fats (g)</Text>
//                         <TextInput
//                             placeholder="Fats"
//                             value={fats}
//                             onChangeText={setFats}
//                             keyboardType="numeric"
//                             className="border border-gray-300 rounded-xl px-4 py-3"
//                         />
//                     </View>
//                     <View className="flex-1">
//                         <Text className="text-lg font-semibold mb-1">Carbs (g)</Text>
//                         <TextInput
//                             placeholder="Carbs"
//                             value={carbs}
//                             onChangeText={setCarbs}
//                             keyboardType="numeric"
//                             className="border border-gray-300 rounded-xl px-4 py-3"
//                         />
//                     </View>
//                 </View>

//                 <Text className="text-lg font-semibold mb-1">Notes</Text>
//                 <TextInput
//                     placeholder="Any additional info..."
//                     className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
//                     multiline
//                     numberOfLines={3}
//                 />

//                 <TouchableOpacity
//                     onPress={handleSave}
//                     className="bg-primary rounded-xl py-4 items-center"
//                 >
//                     <Text className="text-white font-bold text-lg">Save Meal</Text>
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     )
// }

// export default CreateMeal