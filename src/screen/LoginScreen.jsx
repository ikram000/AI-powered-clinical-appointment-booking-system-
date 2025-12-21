import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Image, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { colors } from '../utils/colors';
import { fonts } from '../utils/fonts';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = () => {
    const navigation = useNavigation();
    const [secureEntery, setSecureEntery] = useState(true);
    const handleGoBack=()=>{
 navigation.goBack();
    }
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backButtonWrapper} onPress={handleGoBack}>
                <Ionicons name="arrow-back-outline" size={25} color={colors.primary} />

            </TouchableOpacity>
            <View style={styles.textcontainer}><Text style={styles.headingText}>Hey,</Text>
                <Text style={styles.headingText}>Welcome</Text>
                <Text style={styles.headingText}>Back</Text>
            </View>
            <View style={styles.formContainer}>
                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={30} color={colors.scondary} />
                    <TextInput style={styles.textInput} placeholder='Enter your email' placeholderTextColor={colors.scondary} keyboardType='email-address' />

                </View>
                <View style={styles.inputContainer}>
                    <SimpleLineIcons name="lock" size={30} color={colors.scondary} />
                    <TextInput style={styles.textInput} placeholder='Enter your password' placeholderTextColor={colors.scondary} secureTextEntry={secureEntery} />
                    <TouchableOpacity onPress={() => {
                        setSecureEntery((prev) => !prev);
                    }}>
                        <SimpleLineIcons name="eye" size={20} color={colors.scondary} />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity>
                    <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.loginButtonWrapper}>
                    <Text style={styles.loginText}>Login</Text>
                </TouchableOpacity>
                <Text style={styles.continueText}>or Continue with</Text>
                <TouchableOpacity style={styles.googleButtonContainer}>
                    <Image
                        source={require('../assets/google.png.png')}
                        style={styles.googleImage}
                    />
                    <Text style={styles.googleText}>Goolge</Text>
                </TouchableOpacity>
                <View style={styles.footerCountainer}>
                    <Text style={styles.accountText}>Don't have an account?</Text>
                    <Text style={styles.signUpText}>SignUp</Text>
                </View>
            </View>
        </View>
    )
};

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        padding: 30,
        paddingLeft: 10,
    },

    backButtonWrapper: {
        height: 40,
        width: 40,
        backgroundColor: colors.grey,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textcontainer: {
        marginVertical: 20,
    },
    headingText: {
        fontSize: 32,
        color: colors.primary,
        fontFamily:fonts.SemiBold,
    },
    formContainer: {
        marginTop: 20,
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: colors.scondary,
        borderRadius: 100,
        paddingHorizontal: 20,
        flexDirection: "row",
        alignItems: "center",
        padding: 2,
        marginVertical: 20,
    },
    textInput: {
        flex: 1,
        paddingHorizontal: 10,

    },
    forgotPasswordText: {
        textAlign: "right",
        color: colors.primary,
        marginVertical: 10,
    },
    loginButtonWrapper: {
        backgroundColor: colors.primary,
        borderRadius: 100,
        marginVertical: 20,
    },
    loginText: {
        color: colors.white,
        fontSize: 20,
        textAlign: "center",
        padding: 10,
    },
    continueText: {
        textAlign: "center",
        marginVertical: 20,
        fontSize: 14,
        color: colors.primary,

    },
    googleButtonContainer: {
        flexDirection: "row",
        borderWidth: 2,
        borderBlockColor: colors.primary,
        borderRadius: 100,
        alignItems:"center",
        justifyContent:"center",
        padding:10,
        gap:10,

    },
    googleImage: {
        height: 20,
        width: 20,
        
    },
    googleText: {
        color: colors.primary,
        fontSize: 20,
        
    },
    footerCountainer:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        marginVertical:20,
        gap:5,
    },
    accountText:{
        color:colors.primary,
        fontFamily:fonts.Regular,
    },
    signUpText:{
       color:colors.primary,
       fontFamily: fonts.Bold,
    }

});