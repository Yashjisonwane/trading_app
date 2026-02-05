import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    HelpCircle,
    Bell,
    CreditCard,
    Gift
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const MENU_GROUPS = [
    {
        label: 'Funds & Payments',
        items: [
            { id: '1', title: 'Add Funds', icon: ArrowDownToLine, color: '#10B981' },
            { id: '2', title: 'Withdraw', icon: ArrowUpFromLine, color: '#EF4444' },
            { id: '3', title: 'Payment Methods', icon: CreditCard, color: Colors.primary },
        ]
    },
    {
        label: 'App & Security',
        items: [
            { id: '4', title: 'Transaction History', icon: History, color: '#6366F1' },
            { id: '5', title: 'Security Settings', icon: ShieldCheck, color: '#8B5CF6' },
            { id: '6', title: 'Notifications', icon: Bell, color: '#F59E0B' },
        ]
    },
    {
        label: 'More',
        items: [
            { id: '7', title: 'Rewards & Offers', icon: Gift, color: '#EC4899' },
            { id: '8', title: 'Support & FAQ', icon: HelpCircle, color: '#06B6D4' },
        ]
    }
];

const AccountScreen = ({ navigation }) => {
    const handleLogout = () => {
        navigation.replace('Login');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.profileSection}>
                    <LinearGradient
                        colors={[Colors.primary, '#003E99']}
                        style={styles.profileBg}
                    />

                    <SafeAreaView>
                        <View style={styles.profileHeader}>
                            <View style={styles.avatarWrapper}>
                                <View style={styles.avatar}>
                                    <User size={48} color="white" strokeWidth={1.5} />
                                </View>
                                <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.8}>
                                    <Settings size={14} color={Colors.primary} />
                                </TouchableOpacity>
                            </View>

                            <Text style={styles.userName}>Yash Sharma</Text>
                            <Text style={styles.userId}>VTRKM CLIENT • VT98425</Text>

                            <View style={styles.badgeRow}>
                                <View style={[styles.statusBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                    <ShieldCheck size={12} color="white" />
                                    <Text style={styles.statusBadgeText}>Verified KYC</Text>
                                </View>
                            </View>
                        </View>
                    </SafeAreaView>
                </View>

                <View style={styles.menusWrapper}>
                    {MENU_GROUPS.map((group, idx) => (
                        <View key={idx} style={styles.menuGroup}>
                            <Text style={styles.groupLabel}>{group.label}</Text>
                            <Card style={styles.groupCard} padding={0}>
                                {group.items.map((item, itemIdx) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[
                                            styles.menuItem,
                                            itemIdx === group.items.length - 1 && styles.noBorder
                                        ]}
                                        activeOpacity={0.6}
                                    >
                                        <View style={styles.menuLeft}>
                                            <View style={[styles.iconCircle, { backgroundColor: `${item.color}15` }]}>
                                                <item.icon size={20} color={item.color} strokeWidth={2.5} />
                                            </View>
                                            <Text style={styles.menuTitle}>{item.title}</Text>
                                        </View>
                                        <ChevronRight size={18} color={Colors.tabInactive} />
                                    </TouchableOpacity>
                                ))}
                            </Card>
                        </View>
                    ))}

                    <TouchableOpacity
                        style={styles.logoutBtn}
                        onPress={handleLogout}
                        activeOpacity={0.8}
                    >
                        <View style={styles.logoutInner}>
                            <LogOut size={20} color="#EF4444" />
                            <Text style={styles.logoutText}>Log out of VTRKM</Text>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.appFooter}>
                        <Text style={styles.versionLabel}>VTRKM Trading App • Version 1.2.0</Text>
                        <Text style={styles.copyright}>© 2026 VTRKM Investments Private Limited</Text>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        paddingBottom: 30,
        backgroundColor: 'white',
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        overflow: 'hidden',
    },
    profileBg: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 10,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    cameraBtn: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        backgroundColor: 'white',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
    },
    userName: {
        fontSize: 24,
        fontWeight: '900',
        color: 'white',
    },
    userId: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 4,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    badgeRow: {
        flexDirection: 'row',
        marginTop: 16,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    statusBadgeText: {
        color: 'white',
        fontSize: 11,
        fontWeight: '800',
        marginLeft: 6,
    },
    menusWrapper: {
        paddingHorizontal: 24,
        marginTop: 30,
    },
    menuGroup: {
        marginBottom: 24,
    },
    groupLabel: {
        fontSize: 13,
        fontWeight: '800',
        color: Colors.textSecondary,
        marginBottom: 12,
        marginLeft: 4,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    groupCard: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    noBorder: {
        borderBottomWidth: 0,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.text,
    },
    logoutBtn: {
        marginTop: 8,
        marginBottom: 40,
    },
    logoutInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(239, 68, 68, 0.08)',
        paddingVertical: 18,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '800',
        color: '#EF4444',
        marginLeft: 10,
    },
    appFooter: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    versionLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    copyright: {
        fontSize: 11,
        color: Colors.tabInactive,
        marginTop: 4,
    },
});

export default AccountScreen;
