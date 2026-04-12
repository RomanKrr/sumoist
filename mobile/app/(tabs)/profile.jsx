// import { View, Text, Image } from 'react-native'

// const Profile = () => {
//   return (
//     <View className='flex-1 relative'>
//       <Image
//         source={require("../../assets/images/profile_bg.png")}
//         className='w-full h-1/3 absolute top-0 left-0'
//       />
//       <View className='flew-row gap-1'>
//         <View>
//           <Image
//             source={require("../../assets/images/tape.png")}
//           />
//           <Image
//             source={require("../../assets/images/profile.jpg")}
//             className='w-24 h-24 rounded-full top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
//           />
//           <Text className='text-center text-2xl font-bold'>John Doe</Text>
//           <Text className='text-center text-gray-500'>test@gmail.com</Text>
//         </View>
//         <View>
//           <Text className='text-primary text-center text-xl font-bold'>You have tracked 58 days</Text>
//         </View>
//       </View>
//     </View>
//   )
// }

// export default Profile

import { View, Text, Image, Settings, ScrollView } from "react-native";
import GoalTab from "@/components/GoalTab.jsx";
import RankProgress from "@/components/RankProgress.jsx";
import SettingsMenu from "@/components/SettingsMenu.jsx";
import { useAuth, useUser } from "@clerk/expo";

const Profile = () => {
  const { signOut } = useAuth();
  const { user } = useUser();

  // console.log("User data:", user); 
  // console.log(signOut)

  return (
    <ScrollView>
      <View className="flex-1 relative items-center pb-5">
        <Image
          source={require("../../assets/images/profile_bg.png")}
          className="w-full h-1/3 absolute top-0 left-0"
          resizeMode="cover"
        />

        <View className="items-center mt-24">
          <Image
            source={require("../../assets/images/tape.png")}
            className="w-50 h-20 absolute -top-16 z-10"
            resizeMode="contain"
          />
          <View className="w-28 h-28 rounded-full bg-white border-2 border-primary items-center justify-center shadow-md">
            <Image
              source={require("../../assets/images/profile.jpg")}
              className="w-24 h-24 rounded-full"
            />

          </View>

          <Text className="text-center text-2xl font-bold mt-3">
            {user.fullName || "John Doe"}
          </Text>

          <Text className="text-center text-gray-500">
            {user.emailAddresses[0]?.emailAddress || "test@gmail.com"}
          </Text>

          <View className="mt-6">
            <Text className="text-primary text-center text-xl font-bold">
              You have tracked for 58 days
            </Text>
          </View>

        </View>
        <View className="w-full px-6 mt-4">
          <GoalTab />
          {/* <RankProgress /> */}
          <SettingsMenu signOut={signOut} />
        </View>
      </View>
    </ScrollView>
  );
};

export default Profile;