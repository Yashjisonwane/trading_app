import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    FlatList
} from 'react-native';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { CheckCircle2, Clock, ArrowRight } from 'lucide-react-native';

const TRADES = [
    { id: '1', name: 'RELIANCE', type: 'BUY', qty: '10', price: '2,950.40', status: 'Completed', time: '10:15 AM', isCompleted: true },
    { id: '2', name: 'NIFTY 21800 CE', type: 'SELL', qty: '50', price: '145.20', status: 'Pending', time: '12:30 PM', isCompleted: false },
    { id: '3', name: 'INFY', type: 'BUY', qty: '20', price: '1,675.00', status: 'Completed', time: '09:45 AM', isCompleted: true },
    { id: '4', name: 'TATA MOTORS', type: 'SELL', qty: '100', price: '942.15', status: 'Completed', time: '11:20 AM', isCompleted: true },
];

const TradesScreen = () => {
    const [activeTab, setActiveTab] = useState('All');

    const renderTradeItem = ({ item }) => (
        <Card style={styles.tradeCard} padding={12}>
            <View style={styles.tradeRow}>
                <View style={styles.leftContent}>
                    <View style={[styles.typeBadge, { backgroundColor: item.type === 'BUY' ? 'rgba(40, 167, 69, 0.1)' : 'rgba(220, 53, 69, 0.1)' }]}>
                        <Text style={[styles.typeText, { color: item.type === 'BUY' ? Colors.success : Colors.danger }]}>
                            {item.type}
                        </Text>
                    </View>
                    <View style={styles.nameContainer}>
                        <Text style={styles.assetName}>{item.name}</Text>
                        <Text style={styles.tradeTime}>{item.time}</Text>
                    </View>
                </View>
                <View style={styles.rightContent}>
                    <Text style={styles.tradePrice}>₹{item.price}</Text>
                    <Text style={styles.tradeQty}>{item.qty} Shares</Text>
                </View>
            </View>

            <View style={styles.statusFooter}>
                <View style={styles.statusRow}>
                    {item.isCompleted ? (
                        <CheckCircle2 size={14} color={Colors.success} />
                    ) : (
                        <Clock size={14} color="#F59E0B" />
                    )}
                    <Text style={[styles.statusText, { color: item.isCompleted ? Colors.success : '#F59E0B' }]}>
                        {item.status}
                    </Text>
                </View>
                <TouchableOpacity style={styles.detailsBtn}>
                    <Text style={styles.detailsText}>Details</Text>
                    <ArrowRight size={14} color={Colors.primary} />
                </TouchableOpacity>
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Trades</Text>
            </View>

            <View style={styles.tabContainer}>
                {['All', 'Active', 'Completed'].map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab && styles.activeTab]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                            {tab}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <FlatList
                data={activeTab === 'All' ? TRADES : TRADES.filter(t => activeTab === 'Active' ? !t.isCompleted : t.isCompleted)}
                renderItem={renderTradeItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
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
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.text,
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 12,
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    activeTab: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tabText: {
        fontSize: 14,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    activeTabText: {
        color: 'white',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    tradeCard: {
        borderWidth: 1,
        borderColor: Colors.border,
    },
    tradeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    typeBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginRight: 12,
    },
    typeText: {
        fontSize: 10,
        fontWeight: '800',
    },
    nameContainer: {
        justifyContent: 'center',
    },
    assetName: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.text,
    },
    tradeTime: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    rightContent: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    tradePrice: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.text,
    },
    tradeQty: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    statusFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        marginLeft: 6,
    },
    detailsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailsText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '700',
        marginRight: 4,
    },
});

export default TradesScreen;
