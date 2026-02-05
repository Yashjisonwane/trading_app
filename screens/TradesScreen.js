import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { CheckCircle2, Clock, ArrowRight, History, BarChart2 } from 'lucide-react-native';

const TRADES = [
    { id: '1', name: 'RELIANCE', type: 'BUY', qty: '10', price: '2,950.40', status: 'Completed', time: '10:15 AM Today', isCompleted: true },
    { id: '2', name: 'NIFTY 21800 CE', type: 'SELL', qty: '50', price: '145.20', status: 'Pending', time: '12:30 PM Today', isCompleted: false },
    { id: '3', name: 'INFY', type: 'BUY', qty: '20', price: '1,675.00', status: 'Completed', time: '09:45 AM Today', isCompleted: true },
    { id: '4', name: 'TATA MOTORS', type: 'SELL', qty: '100', price: '942.15', status: 'Completed', time: '11:20 AM Today', isCompleted: true },
    { id: '5', name: 'WIPRO', type: 'BUY', qty: '200', price: '482.50', status: 'Completed', time: 'Yesterday', isCompleted: true },
];

const TradesScreen = () => {
    const [activeTab, setActiveTab] = useState('All');

    const renderTradeItem = ({ item }) => (
        <Card style={styles.tradeCard} padding={16}>
            <View style={styles.tradeHeader}>
                <View style={styles.tradeNameRow}>
                    <View style={[styles.typeMarker, { backgroundColor: item.type === 'BUY' ? Colors.success : Colors.danger }]} />
                    <View>
                        <Text style={styles.assetName}>{item.name}</Text>
                        <Text style={styles.tradeMeta}>{item.type} • {item.qty} Qty</Text>
                    </View>
                </View>
                <View style={styles.priceCol}>
                    <Text style={styles.tradePrice}>₹{item.price}</Text>
                    <Text style={styles.tradeTime}>{item.time}</Text>
                </View>
            </View>

            <View style={styles.tradeFooter}>
                <View style={[styles.statusTag, { backgroundColor: item.isCompleted ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 158, 11, 0.08)' }]}>
                    {item.isCompleted ? (
                        <CheckCircle2 size={12} color={Colors.success} strokeWidth={3} />
                    ) : (
                        <Clock size={12} color="#D97706" strokeWidth={3} />
                    )}
                    <Text style={[styles.statusLabel, { color: item.isCompleted ? Colors.success : '#D97706' }]}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>

                <TouchableOpacity style={styles.viewDetails}>
                    <Text style={styles.viewText}>Order Details</Text>
                    <ArrowRight size={14} color={Colors.primary} />
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <View style={styles.headerTitleRow}>
                    <BarChart2 size={24} color={Colors.primary} />
                    <Text style={styles.headerTitle}>Order Book</Text>
                </View>
                <TouchableOpacity style={styles.historyBtn}>
                    <History size={18} color={Colors.textSecondary} />
                </TouchableOpacity>
            </View>

            <View style={styles.tabWrapper}>
                <View style={styles.tabContainer}>
                    {['All', 'Active', 'Completed'].map((tab) => {
                        const isActive = activeTab === tab;
                        return (
                            <TouchableOpacity
                                key={tab}
                                style={[styles.tab, isActive && styles.activeTab]}
                                onPress={() => setActiveTab(tab)}
                                activeOpacity={0.8}
                            >
                                <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </View>

            <FlatList
                data={activeTab === 'All' ? TRADES : TRADES.filter(t => activeTab === 'Active' ? !t.isCompleted : t.isCompleted)}
                renderItem={renderTradeItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
                showsVerticalScrollIndicator={false}
            />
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
        paddingHorizontal: 24,
        paddingVertical: 20,
    },
    headerTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: Colors.text,
        marginLeft: 10,
    },
    historyBtn: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    tabWrapper: {
        paddingHorizontal: 24,
        marginBottom: 20,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#E2E8F0',
        padding: 4,
        borderRadius: 16,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 12,
    },
    activeTab: {
        backgroundColor: 'white',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    activeTabText: {
        color: Colors.text,
        fontWeight: '800',
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    tradeCard: {
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    tradeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    tradeNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    typeMarker: {
        width: 4,
        height: 32,
        borderRadius: 2,
        marginRight: 12,
    },
    assetName: {
        fontSize: 17,
        fontWeight: '800',
        color: Colors.text,
    },
    tradeMeta: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
        fontWeight: '600',
    },
    priceCol: {
        alignItems: 'flex-end',
    },
    tradePrice: {
        fontSize: 17,
        fontWeight: '800',
        color: Colors.text,
    },
    tradeTime: {
        fontSize: 11,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    tradeFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    statusTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusLabel: {
        fontSize: 10,
        fontWeight: '800',
        marginLeft: 6,
        letterSpacing: 0.5,
    },
    viewDetails: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewText: {
        fontSize: 13,
        color: Colors.primary,
        fontWeight: '700',
        marginRight: 4,
    },
});

export default TradesScreen;
