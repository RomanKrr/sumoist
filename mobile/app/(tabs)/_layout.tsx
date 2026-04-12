import { Redirect, Tabs } from 'expo-router'
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from '@clerk/expo'
// import useSafeAreaInsets  from 'react-native-safe-area-context'
import Header from '@/components/Header'

const TabsLayout = () => {
    const { isSignedIn, isLoaded } = useAuth()
    // const insets = useSafeAreaInsets();

    if (!isLoaded) { return null }
    if (!isSignedIn) { return <Redirect href="/(auth)" /> }

    return (
        <Tabs screenOptions={{
            header: () => <Header />,
            // header: (props) => (
            //     <Header title={props.options.title ?? "App"} />
            // ),
            tabBarActiveTintColor: "#5d0016",
            tabBarInactiveTintColor: "#1A1A1A",
            tabBarStyle: {
                backgroundColor: "transparent",
                borderTopWidth: 1,
                marginHorizontal: 10,
                // marginBottom: insets.bottom,
            },
            tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: "600",
            },
            sceneStyle: { backgroundColor: "transparent" },
        }}>
            <Tabs.Screen
                name='home'
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} />,
                }}
            />
            <Tabs.Screen
                name='notes'
                options={{
                    title: "Notes",
                    tabBarIcon: ({ color, size }) => <Ionicons name="book" size={size} />,
                }}
            />
            <Tabs.Screen
                name='sensei'
                options={{
                    title: "Sensei",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => <Ionicons name="camera" size={size} />,
                }}
            />
            <Tabs.Screen
                name='profile'
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} />,
                }}
            />
        </Tabs>
    )
}

export default TabsLayout