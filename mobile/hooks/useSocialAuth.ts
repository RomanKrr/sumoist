import { useSSO } from "@clerk/expo";
import { useState } from "react";
import { Alert } from "react-native";

function useSocialAuth() {
    const [isLoading, setIsLoading] = useState(false);
    const { startSSOFlow } = useSSO();

    const handleSocialAuth = async (strategy: "oauth_google" | "oauth_apple") => {
        setIsLoading(true);

        try {
            const { createdSessionId, setActive } = await startSSOFlow({ strategy })
            if (createdSessionId && setActive) {
                await setActive({ session: createdSessionId })
            }
        } catch (error: any) {
            console.log("SSO ERROR FULL:", JSON.stringify(error, null, 2));
            Alert.alert("Error", "Check console");

        } finally {
            setIsLoading(false)
        }
    }
    return { isLoading, handleSocialAuth }
}

export default useSocialAuth;