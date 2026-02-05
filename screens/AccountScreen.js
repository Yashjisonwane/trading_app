import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Image
} from 'react-native';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import {
    User,
    ArrowDownToLine,
    ArrowUpFromLine,
    History,
    LogOut,
    ChevronRight,
    ShieldCheck,
    Settings,
    HelpCircle
} from 'lucide-react-native';

const MENU_ITEMS = [
    { id: '1', title: 'Deposit Funds', icon: ArrowDownToLine, color: Colors.primary },
    { id: '2', title: 'Withdraw Funds', icon: ArrowUpFromLine, color: Colors.primary },
    { id: '3', title: 'Transaction History', icon: History, color: Colors.primary },
    { id: '4', title: 'Security & Privacy', icon: ShieldCheck, color: Colors.primary },
    { id: '5', title: 'App Settings', icon: Settings, color: Colors.primary },
    { id: '6', title: 'Help & Support', icon: HelpCircle, color: Colors.primary },
];

const AccountScreen = ({ navigation }) => {
    const handleLogout = () => {
        // Navigate back to Login
        navigation.replace('Login');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <User size={40} color="white" />
                        </View>
                        <TouchableOpacity style={styles.editBtn}>
                            <Text style={styles.editBtnText}>Edit</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.userName}>Yash Sharma</Text>
                    <Text style={styles.userId}>Client ID: VT98425</Text>
                </View>

                <View style={styles.menuContainer}>
                    {MENU_ITEMS.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.menuItem}>
                            <View style={styles.menuLeft}>
                                <View style={styles.iconCircle}>
                                    <item.icon size={20} color={item.color} />
                                </View>
                                <Text style={styles.menuTitle}>{item.title}</Text>
                            </View>
                            <ChevronRight size={20} color={Colors.tabInactive} />
                        </TouchableOpacity>
                    ))}

                    <TouchableOpacity
                        style={[styles.menuItem, styles.logoutItem]}
                        onPress={handleLogout}
                    >
                        <View style={styles.menuLeft}>
                            <View style={[styles.iconCircle, { backgroundColor: 'rgba(220, 53, 69, 0.1)' }]}>
                                <LogOut size={20} color={Colors.danger} />
                            </View>
                            <Text style={[styles.menuTitle, { color: Colors.danger }]}>Logout</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.versionText}>Version 1.0.0 (Build 124)</Text>
                    <Text style={styles.footerText}>Made with ❤️ in India</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    profileHeader: {
        alignItems: 'center',
        paddingVertical: 30,
        backgroundColor: 'white',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        marginBottom: 20,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editBtn: {
        position: 'absolute',
        bottom: 0,
        right: -5,
        backgroundColor: 'white',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        elevation: 2,
    },
    editBtnText: {
        fontSize: 10,
        fontWeight: '700',
        color: Colors.primary,
    },
    userName: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.text,
    },
    userId: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    menuContainer: {
        paddingHorizontal: 20,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 82, 204, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    logoutItem: {
        marginTop: 12,
        borderColor: 'rgba(220, 53, 69, 0.2)',
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    versionText: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    footerText: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 4,
    },
});

export default AccountScreen;
