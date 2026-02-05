import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    FlatList
} from 'react-native';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { Wallet, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react-native';

const HOLDINGS = [
    { id: '1', name: 'Reliance Industries', qty: '10', buyPrice: '2,450.00', currentPrice: '2,956.40', pl: '+5,064.00', isProfit: true },
    { id: '2', name: 'HDFC Bank', qty: '25', buyPrice: '1,520.00', currentPrice: '1,452.10', pl: '-1,697.50', isProfit: false },
    { id: '3', name: 'Tata Motors', qty: '50', buyPrice: '620.00', currentPrice: '940.20', pl: '+16,010.00', isProfit: true },
    { id: '4', name: 'TCS', qty: '5', buyPrice: '3,800.00', currentPrice: '4,120.35', pl: '+1,601.75', isProfit: true },
];

const PortfolioScreen = () => {
    const renderHoldingItem = ({ item }) => (
        <Card style={styles.holdingCard}>
            <View style={styles.holdingHeader}>
                <Text style={styles.assetName}>{item.name}</Text>
                <Text style={[styles.plText, { color: item.isProfit ? Colors.success : Colors.danger }]}>
                    {item.pl}
                </Text>
            </View>

            <View style={styles.holdingDetails}>
                <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Qty</Text>
                    <Text style={styles.detailValue}>{item.qty}</Text>
                </View>
                <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>Buy Price</Text>
                    <Text style={styles.detailValue}>₹{item.buyPrice}</Text>
                </View>
                <View style={styles.detailCol}>
                    <Text style={styles.detailLabel}>CMP</Text>
                    <Text style={styles.detailValue}>₹{item.currentPrice}</Text>
                </View>
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Portfolio</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryRow}>
                        <Card style={styles.summaryCard} padding={12}>
                            <View style={styles.cardHeader}>
                                <Wallet size={18} color={Colors.primary} />
                                <Text style={styles.summaryLabel}>Ledger Balance</Text>
                            </View>
                            <Text style={styles.summaryValue}>₹85,450</Text>
                        </Card>
                        <Card style={styles.summaryCard} padding={12}>
                            <View style={styles.cardHeader}>
                                <PieChart size={18} color={Colors.primary} />
                                <Text style={styles.summaryLabel}>Margin Avail.</Text>
                            </View>
                            <Text style={styles.summaryValue}>₹45,200</Text>
                        </Card>
                    </View>

                    <View style={styles.summaryRow}>
                        <Card style={styles.summaryCard} padding={12}>
                            <View style={styles.cardHeader}>
                                <ArrowUpRight size={18} color={Colors.primary} />
                                <Text style={styles.summaryLabel}>Net Holding Margin</Text>
                            </View>
                            <Text style={styles.summaryValue}>₹1,00,000</Text>
                        </Card>
                        <Card style={styles.summaryCard} padding={12}>
                            <View style={styles.cardHeader}>
                                <ArrowUpRight size={18} color={Colors.success} />
                                <Text style={styles.summaryLabel}>Total P&L</Text>
                            </View>
                            <Text style={[styles.summaryValue, { color: Colors.success }]}>+₹20,978</Text>
                        </Card>
                    </View>
                </View>

                <View style={styles.holdingsSection}>
                    <Text style={styles.sectionTitle}>Holdings ({HOLDINGS.length})</Text>

                    <FlatList
                        data={HOLDINGS}
                        renderItem={renderHoldingItem}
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
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: Colors.text,
    },
    scrollContent: {
        paddingBottom: 30,
    },
    summaryContainer: {
        paddingHorizontal: 14,
        marginBottom: 24,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    summaryCard: {
        flex: 0.48,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    summaryLabel: {
        fontSize: 11,
        color: Colors.textSecondary,
        fontWeight: '600',
        marginLeft: 6,
    },
    summaryValue: {
        fontSize: 16,
        fontWeight: '800',
        color: Colors.text,
    },
    holdingsSection: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 16,
    },
    holdingCard: {
        borderWidth: 1,
        borderColor: Colors.border,
    },
    holdingHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    assetName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    plText: {
        fontSize: 14,
        fontWeight: '800',
    },
    holdingDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailCol: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 11,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.text,
    },
});

export default PortfolioScreen;
