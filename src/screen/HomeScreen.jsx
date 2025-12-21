import { Image, StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import React from 'react';
import { colors } from "../utils/colors";
import { fonts } from '../utils/fonts';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const HomeScreen = () => {
    const navigation = useNavigation();


    const handleLogin = () => {
        navigation.navigate("Login")
    }
    return (
        <View style={styles.container}>
            <Image
                source={require('../assets/logo.png')}
                style={styles.logo}
            />
            <Image
                source={require('../assets/man.png')}
                style={styles.bannerImage}
            />
            <Text style={styles.title}>MediPulse

            </Text>
            <Text style={styles.subtitle}>A smart clinical management app that leverages AI to improve appointment scheduling and patient experience.


            </Text>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.loginButtonWrapper, { backgroundColor: colors.primary },
                ]}
                    onPress={handleLogin}
                >

                    <Text style={styles.loginButtonText}>
                        Login
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.loginButtonWrapper}>
                    <Text style={styles.signupButtonText}>
                        SignUp
                    </Text>
                </TouchableOpacity>

            </View>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 40,
    },
    logo: {
        width: width * 0.5,
        height: width * 0.5,
        resizeMode: 'contain',
        marginVertical: 20,
    },
    bannerImage: {
        width: width * 0.9,
        height: width * 0.5,
        resizeMode: 'contain',
        marginVertical: 20,
    },

    title: {

        fontSize: 40,
        fontFamily: fonts.SemiBold,
        textAlign: "center",
        color: colors.primary,
        marginVertical: 10,



    },
    subtitle: {
        fontSize: 16,
        fontFamily: fonts.Medium,
        textAlign: 'center',
        color: colors.secondary,
        marginBottom: 20,
    },

    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        height: 60,
        borderRadius: 100,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: colors.primary,
        marginTop: 20,

    },
    loginButtonWrapper: {
        justifyContent: "center",
        alignItems: "center",
        width: "50%",
        borderRadius: 100,
        flex: 1,
    },

    loginButtonText: {
        color: colors.white,
        fontSize: 18,
        fontFamily: colors.SemiBold,

    },
    signupButtonText: {

        fontSize: 18,
        fontFamily: colors.SemiBold,
        color: colors.primary,
    }


});


