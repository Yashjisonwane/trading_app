import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    FlatList,
    StatusBar,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { Wallet, PieChart, ArrowUpRight, Target, Briefcase } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const HOLDINGS = [
    { id: '1', name: 'Reliance Industries', qty: '10', buyPrice: '2,450.00', currentPrice: '2,956.40', pl: '+5,064.00', isProfit: true, change: '+20.6%' },
    { id: '2', name: 'HDFC Bank', qty: '25', buyPrice: '1,520.00', currentPrice: '1,452.10', pl: '-1,697.50', isProfit: false, change: '-4.5%' },
    { id: '3', name: 'Tata Motors', qty: '50', buyPrice: '620.00', currentPrice: '940.20', pl: '+16,010.00', isProfit: true, change: '+51.6%' },
    { id: '4', name: 'TCS', qty: '5', buyPrice: '3,800.00', currentPrice: '4,120.35', pl: '+1,601.75', isProfit: true, change: '+8.4%' },
];

const PortfolioScreen = () => {
    const renderHoldingItem = ({ item }) => (
        <Card style={styles.holdingCard} padding={16}>
            <View style={styles.holdingHeader}>
                <View style={styles.assetMain}>
                    <View style={styles.assetInitial}>
                        <Text style={styles.initialText}>{item.name.charAt(0)}</Text>
                    </View>
                    <View>
                        <Text style={styles.assetName}>{item.name}</Text>
                        <Text style={styles.qtyText}>{item.qty} Shares</Text>
                    </View>
                </View>
                <View style={styles.plContainer}>
                    <Text style={[styles.plText, { color: item.isProfit ? Colors.success : Colors.danger }]}>
                        {item.pl}
                    </Text>
                    <View style={[styles.changeBadge, { backgroundColor: item.isProfit ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }]}>
                        <Text style={[styles.changeBadgeText, { color: item.isProfit ? Colors.success : Colors.danger }]}>
                            {item.change}
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.holdingDivider} />

            <View style={styles.holdingDetailsGrid}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Avg. Cost</Text>
                    <Text style={styles.detailValue}>₹{item.buyPrice}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>LTP</Text>
                    <Text style={styles.detailValue}>₹{item.currentPrice}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Market Value</Text>
                    <Text style={styles.detailValue}>₹{(parseFloat(item.qty) * parseFloat(item.currentPrice.replace(',', ''))).toLocaleString()}</Text>
                </View>
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <View style={styles.headerTitleContainer}>
                    <Briefcase size={24} color={Colors.primary} />
                    <Text style={styles.headerTitle}>My Portfolio</Text>
                </View>
                <TouchableOpacity style={styles.analysisBtn}>
                    <Text style={styles.analysisText}>Analysis</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryRow}>
                        <LinearGradient
                            colors={['#FFFFFF', '#F8FAFC']}
                            style={styles.summaryCard}
                        >
                            <View style={styles.cardIconBox}>
                                <Wallet size={18} color={Colors.primary} />
                            </View>
                            <Text style={styles.summaryLabel}>Invested</Text>
                            <Text style={styles.summaryValue}>₹1,24,222</Text>
                        </LinearGradient>

                        <LinearGradient
                            colors={['#FFFFFF', '#F8FAFC']}
                            style={styles.summaryCard}
                        >
                            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                                <ArrowUpRight size={18} color={Colors.success} />
                            </View>
                            <Text style={styles.summaryLabel}>Total P&L</Text>
                            <Text style={[styles.summaryValue, { color: Colors.success }]}>+₹20,978</Text>
                        </LinearGradient>
                    </View>

                    <View style={styles.summaryRow}>
                        <LinearGradient
                            colors={['#FFFFFF', '#F8FAFC']}
                            style={styles.summaryCard}
                        >
                            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(0, 82, 204, 0.1)' }]}>
                                <PieChart size={18} color={Colors.primary} />
                            </View>
                            <Text style={styles.summaryLabel}>Market Value</Text>
                            <Text style={styles.summaryValue}>₹1,45,200</Text>
                        </LinearGradient>

                        <LinearGradient
                            colors={['#FFFFFF', '#F8FAFC']}
                            style={styles.summaryCard}
                        >
                            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(251, 191, 36, 0.1)' }]}>
                                <Target size={18} color="#F59E0B" />
                            </View>
                            <Text style={styles.summaryLabel}>Day's P&L</Text>
                            <Text style={[styles.summaryValue, { color: Colors.danger }]}>-₹1,450</Text>
                        </LinearGradient>
                    </View>
                </View>

                <View style={styles.holdingsSection}>
                    <View style={styles.listHeader}>
                        <Text style={styles.sectionTitle}>Holdings</Text>
                        <View style={styles.countBadge}>
                            <Text style={styles.countText}>{HOLDINGS.length}</Text>
                        </View>
                    </View>

                    <FlatList
                        data={HOLDINGS}
                        renderItem={renderHoldingItem}
                        keyExtractor={item => item.id}
                        scrollEnabled={false}
                        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

// Re-using styles with enhancements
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
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: Colors.text,
        marginLeft: 10,
    },
    analysisBtn: {
        backgroundColor: Colors.primaryLight,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
    },
    analysisText: {
        color: Colors.primary,
        fontSize: 13,
        fontWeight: '700',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    summaryContainer: {
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    summaryCard: {
        flex: 0.47,
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2,
        shadowColor: Colors.text,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    cardIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(0, 82, 204, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    summaryLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        fontWeight: '600',
        marginBottom: 4,
    },
    summaryValue: {
        fontSize: 17,
        fontWeight: '800',
        color: Colors.text,
    },
    holdingsSection: {
        paddingHorizontal: 24,
    },
    listHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: Colors.text,
    },
    countBadge: {
        backgroundColor: Colors.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        marginLeft: 10,
    },
    countText: {
        color: Colors.primary,
        fontSize: 12,
        fontWeight: '800',
    },
    holdingCard: {
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    holdingHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    assetMain: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    assetInitial: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    initialText: {
        fontSize: 18,
        fontWeight: '800',
        color: Colors.text,
    },
    assetName: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    qtyText: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    plContainer: {
        alignItems: 'flex-end',
    },
    plText: {
        fontSize: 15,
        fontWeight: '800',
    },
    changeBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        marginTop: 4,
    },
    changeBadgeText: {
        fontSize: 10,
        fontWeight: '800',
    },
    holdingDivider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 16,
    },
    holdingDetailsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailItem: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 11,
        color: Colors.textSecondary,
        marginBottom: 4,
        fontWeight: '500',
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.text,
    },
});

export default PortfolioScreen;
