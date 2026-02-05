import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    FlatList
} from 'react-native';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { TrendingUp, TrendingDown, Bell, Search } from 'lucide-react-native';

const MARKET_DATA = [
    { id: '1', name: 'NIFTY 50', price: '21,710.85', change: '+1.25%', isProfit: true },
    { id: '2', name: 'SENSEX', price: '71,941.57', change: '+1.10%', isProfit: true },
    { id: '3', name: 'RELIANCE', price: '2,956.40', change: '-0.45%', isProfit: false },
    { id: '4', name: 'HDFC BANK', price: '1,452.10', change: '+0.80%', isProfit: true },
    { id: '5', name: 'TCS', price: '4,120.35', change: '-1.20%', isProfit: false },
    { id: '6', name: 'INFY', price: '1,680.00', change: '+2.15%', isProfit: true },
    { id: '7', name: 'ICICI BANK', price: '1,022.45', change: '-0.15%', isProfit: false },
    { id: '8', name: 'TATA MOTORS', price: '940.20', change: '+3.40%', isProfit: true },
];

const DashboardScreen = () => {
    const renderMarketItem = ({ item }) => (
        <Card style={styles.marketCard} padding={12}>
            <View style={styles.marketRow}>
                <View>
                    <Text style={styles.assetName}>{item.name}</Text>
                    <Text style={styles.assetPrice}>₹{item.price}</Text>
                </View>
                <View style={styles.changeContainer}>
                    <Text style={[styles.percentageChange, { color: item.isProfit ? Colors.success : Colors.danger }]}>
                        {item.change}
                    </Text>
                    {item.isProfit ? (
                        <TrendingUp size={16} color={Colors.success} />
                    ) : (
                        <TrendingDown size={16} color={Colors.danger} />
                    )}
                </View>
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome back,</Text>
                    <Text style={styles.userName}>Yash Sharma</Text>
                </View>
                <View style={styles.headerIcons}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Search size={22} color={Colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Bell size={22} color={Colors.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.balanceSection}>
                    <Card style={styles.balanceCard} padding={20}>
                        <Text style={styles.balanceLabel}>Total Balance</Text>
                        <Text style={styles.mainBalance}>₹1,45,200.00</Text>
                        <View style={styles.divider} />
                        <View style={styles.subBalanceRow}>
                            <View>
                                <Text style={styles.subBalanceLabel}>Available Balance</Text>
                                <Text style={styles.subBalanceValue}>₹45,200.00</Text>
                            </View>
                            <TouchableOpacity style={styles.addFundsBtn}>
                                <Text style={styles.addFundsText}>+ Add Money</Text>
                            </TouchableOpacity>
                        </View>
                    </Card>
                </View>

                <View style={styles.marketSection}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Market Overview</Text>
                        <TouchableOpacity>
                            <Text style={styles.seeAll}>See All</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={MARKET_DATA}
                        renderItem={renderMarketItem}
                        keyExtractor={item => item.id}
                        scrollEnabled={false}
                        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                    />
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    greeting: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    userName: {
        fontSize: 20,
        fontWeight: '700',
        color: Colors.text,
    },
    headerIcons: {
        flexDirection: 'row',
    },
    iconButton: {
        marginLeft: 16,
        padding: 8,
        backgroundColor: 'white',
        borderRadius: 10,
        elevation: 1,
    },
    scrollContent: {
        paddingBottom: 30,
    },
    balanceSection: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    balanceCard: {
        backgroundColor: Colors.primary,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        fontWeight: '500',
    },
    mainBalance: {
        color: 'white',
        fontSize: 32,
        fontWeight: '800',
        marginTop: 8,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginVertical: 16,
    },
    subBalanceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    subBalanceLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
    },
    subBalanceValue: {
        color: 'white',
        fontSize: 18,
        fontWeight: '700',
        marginTop: 2,
    },
    addFundsBtn: {
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    addFundsText: {
        color: Colors.primary,
        fontWeight: '700',
        fontSize: 12,
    },
    marketSection: {
        paddingHorizontal: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    seeAll: {
        fontSize: 14,
        color: Colors.primary,
        fontWeight: '600',
    },
    marketCard: {
        borderWidth: 1,
        borderColor: Colors.border,
    },
    marketRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    assetName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    assetPrice: {
        fontSize: 14,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    changeContainer: {
        alignItems: 'flex-end',
    },
    percentageChange: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 2,
    },
});

export default DashboardScreen;
