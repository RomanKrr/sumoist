// import React, { useState } from 'react'
// import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native'
// import { useAuth, useSignUp } from '@clerk/expo'
// import { type Href, Link, useRouter } from 'expo-router'

// export default function SignUpScreen() {
//     const { signUp, errors, fetchStatus } = useSignUp()
//     const { isSignedIn } = useAuth()
//     const router = useRouter()

//     const [emailAddress, setEmailAddress] = useState('')
//     const [password, setPassword] = useState('')
//     const [code, setCode] = useState('')

//     const handleSubmit = async () => {
//         if (!signUp) return

//         const { error } = await signUp.password({
//             emailAddress,
//             password,
//         })

//         if (error) {
//             console.error(error)
//             Alert.alert('Sign up error', JSON.stringify(error))
//             return
//         }

//         if (!error) {
//             await signUp.verifications.sendEmailCode()
//         }
//     }

//     const handleVerify = async () => {
//         if (!signUp) return
//         await signUp.verifications.verifyEmailCode({ code })

//         if (signUp.status === 'complete') {
//             await signUp.finalize({
//                 navigate: ({ session, decorateUrl }) => {
//                     const url = decorateUrl('/')
//                     if (url.startsWith('http')) {
//                         window.location.href = url
//                     } else {
//                         router.push(url as Href)
//                     }
//                 },
//             })
//         }
//     }

//     if (signUp?.status === 'complete' || isSignedIn) {
//         return null
//     }

//     // Форма верифікації коду
//     if (
//         signUp?.status === 'missing_requirements' &&
//         signUp.unverifiedFields.includes('email_address') &&
//         signUp.missingFields.length === 0
//     ) {
//         return (
//             <View style={styles.container}>
//                 <Text style={styles.title}>Verify your account</Text>

//                 <TextInput
//                     style={styles.input}
//                     value={code}
//                     placeholder="Enter your verification code"
//                     onChangeText={setCode}
//                     keyboardType="numeric"
//                 />

//                 <Pressable
//                     style={[styles.button, fetchStatus === 'fetching' && styles.buttonDisabled]}
//                     onPress={handleVerify}
//                     disabled={fetchStatus === 'fetching'}
//                 >
//                     <Text style={styles.buttonText}>Verify</Text>
//                 </Pressable>

//                 <Pressable onPress={() => signUp.verifications.sendEmailCode()}>
//                     <Text style={styles.secondaryButtonText}>I need a new code</Text>
//                 </Pressable>
//             </View>
//         )
//     }

//     // Основна форма Sign Up
//     return (
//         <View style={styles.container}>
//             <Text style={styles.title}>Sign up</Text>

//             <Text style={styles.label}>Email address</Text>
//             <TextInput
//                 style={styles.input}
//                 autoCapitalize="none"
//                 value={emailAddress}
//                 placeholder="Enter email"
//                 onChangeText={setEmailAddress}
//                 keyboardType="email-address"
//             />

//             <Text style={styles.label}>Password</Text>
//             <TextInput
//                 style={styles.input}
//                 value={password}
//                 placeholder="Enter password"
//                 secureTextEntry
//                 onChangeText={setPassword}
//             />

//             <Pressable
//                 style={[
//                     styles.button,
//                     (!emailAddress || !password || fetchStatus === 'fetching') && styles.buttonDisabled,
//                 ]}
//                 onPress={handleSubmit}
//                 disabled={!emailAddress || !password || fetchStatus === 'fetching'}
//             >
//                 <Text style={styles.buttonText}>Sign up</Text>
//             </Pressable>

//             <View style={styles.linkContainer}>
//                 <Text>Already have an account? </Text>
//                 <Link href="/(auth)/sign-in">
//                     <Text style={{ color: '#0a7ea4', fontWeight: '600' }}>Sign in</Text>
//                 </Link>
//             </View>
//         </View>
//     )
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 20, gap: 12, justifyContent: 'center' },
//     title: { fontSize: 24, fontWeight: '600', marginBottom: 8 },
//     label: { fontWeight: '600', fontSize: 14 },
//     input: {
//         borderWidth: 1,
//         borderColor: '#ccc',
//         borderRadius: 8,
//         padding: 12,
//         fontSize: 16,
//         backgroundColor: '#fff',
//     },
//     button: {
//         backgroundColor: '#0a7ea4',
//         paddingVertical: 12,
//         paddingHorizontal: 24,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginTop: 8,
//     },
//     buttonText: { color: '#fff', fontWeight: '600' },
//     buttonDisabled: { opacity: 0.5 },
//     secondaryButtonText: { color: '#0a7ea4', fontWeight: '600', marginTop: 8 },
//     linkContainer: { flexDirection: 'row', gap: 4, marginTop: 12, alignItems: 'center' },
// })