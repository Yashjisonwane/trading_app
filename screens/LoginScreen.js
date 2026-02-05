import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    Dimensions,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { CircleDollarSign, MoveUp } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        navigation.replace('Main');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Background with Positive Vibes (Abstract Gradient & Upward Trend) */}
            <View style={styles.bgContainer}>
                <LinearGradient
                    colors={[Colors.primary, '#003E99', '#002663']}
                    style={styles.gradientBg}
                />

                {/* Abstract "Positive" Element: Rising Curve */}
                <View style={styles.abstractCurve} />
                <View style={styles.abstractCircle} />

                {/* Modern Upward Growth Visual */}
                <View style={styles.trendContainer}>
                    <MoveUp color="rgba(255,255,255,0.2)" size={120} strokeWidth={1} style={styles.trendIcon} />
                </View>
            </View>

            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <View style={styles.header}>
                        <View style={styles.logoContainer}>
                            <View style={styles.innerLogoCircle}>
                                <CircleDollarSign size={40} color={Colors.primary} strokeWidth={2.5} />
                            </View>
                        </View>
                        <Text style={styles.appName}>VTRKM</Text>
                        <Text style={styles.subtitle}>Empowering Your Financial Growth</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <Card style={styles.loginCard}>
                            <Text style={styles.welcomeText}>Welcome Back</Text>
                            <Text style={styles.loginSubtitle}>Login to manage your portfolio</Text>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Username</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="e.g. yash_investment"
                                    value={username}
                                    onChangeText={setUsername}
                                    autoCapitalize="none"
                                    placeholderTextColor={Colors.tabInactive}
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="••••••••"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                    placeholderTextColor={Colors.tabInactive}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.forgotPass}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.forgotText}>Forgot Password?</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.loginButton}
                                onPress={handleLogin}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={[Colors.primary, '#0047B3']}
                                    style={styles.buttonGradient}
                                >
                                    <Text style={styles.loginButtonText}>LOGIN TO ACCOUNT</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.signupContainer}>
                                <Text style={styles.signupText}>Don't have an account? <Text style={styles.signupLink}>Sign Up</Text></Text>
                            </TouchableOpacity>
                        </Card>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.disclaimer}>
                            By logging in, you agree to our Terms and Conditions. Investing in securities market is subject to market risks.
                        </Text>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    bgContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.45,
        backgroundColor: Colors.primary,
    },
    gradientBg: {
        ...StyleSheet.absoluteFillObject,
    },
    abstractCurve: {
        position: 'absolute',
        bottom: -20,
        right: -50,
        width: width,
        height: width,
        borderRadius: width / 2,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
    },
    abstractCircle: {
        position: 'absolute',
        top: -50,
        left: -50,
        width: 200,
        height: 200,
        borderRadius: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
    },
    trendContainer: {
        position: 'absolute',
        bottom: 60,
        right: 30,
        transform: [{ rotate: '-15deg' }],
    },
    trendIcon: {
        opacity: 0.15,
    },
    safeArea: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 84,
        height: 84,
        borderRadius: 24,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        transform: [{ rotate: '10deg' }],
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
    },
    innerLogoCircle: {
        width: 70,
        height: 70,
        borderRadius: 20,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    appName: {
        fontSize: 34,
        fontWeight: '900',
        color: 'white',
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.85)',
        marginTop: 6,
        fontWeight: '500',
    },
    formContainer: {
        width: '100%',
    },
    loginCard: {
        padding: 24,
        borderRadius: 24,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
    },
    welcomeText: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.text,
    },
    loginSubtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginBottom: 24,
        marginTop: 4,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 8,
    },
    input: {
        height: 54,
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        borderRadius: 14,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#F8FAFC',
        color: Colors.text,
    },
    forgotPass: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotText: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '600',
    },
    loginButton: {
        borderRadius: 14,
        overflow: 'hidden',
        elevation: 4,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonGradient: {
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 1,
    },
    signupContainer: {
        marginTop: 24,
        alignItems: 'center',
    },
    signupText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    signupLink: {
        color: Colors.primary,
        fontWeight: '700',
    },
    footer: {
        marginTop: 30,
        paddingHorizontal: 20,
    },
    disclaimer: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.6)',
        textAlign: 'center',
        lineHeight: 16,
    },
});

export default LoginScreen;
