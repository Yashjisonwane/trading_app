import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    StatusBar,
    TextInput
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import Card from '../components/Card';
import { Search, Filter } from 'lucide-react-native';

const CATEGORIES = ['MCX F&O', 'NSE Equity', 'NSE F&O', 'Comex', 'Forex & Crypto'];

const MARKET_DATA = {
    'MCX F&O': [
        { id: '1', name: 'CRUDEOIL', date: '2026-02-19', chg: '-77.00', h: '5831', l: '5750', o: '5798', price1: '5812', price2: '5814', isProfit: false },
        { id: '2', name: 'NATURALGAS', date: '2026-02-24', chg: '-4.40', h: '323.7', l: '308.6', o: '323.6', price1: '310.7', price2: '310.8', isProfit: false },
    ],
    'NSE F&O': [
        { id: '3', name: '3600NE', date: '2026-02-24', chg: '-25.30', h: '1188.3', l: '1136.7', o: '1188.3', price1: '1145.8', price2: '1147', isProfit: false },
        { id: '4', name: 'ABB', date: '2026-02-24', chg: '+10.50', h: '5833.5', l: '5656', o: '5760', price1: '5768.5', price2: '5777', isProfit: true },
        { id: '5', name: 'ABCAPITAL', date: '2026-02-24', chg: '-2.75', h: '347.5', l: '335.45', o: '347.5', price1: '345', price2: '345.25', isProfit: false },
        { id: '6', name: 'ACE JAN 0 CE', date: '2026-02-24', chg: '+22.50', h: '898.5', l: '861.45', o: '877.05', price1: '897', price2: '898', isProfit: true },
        { id: '7', name: 'ADANIENSOL', date: '2026-02-24', chg: '+20.45', h: '1019.75', l: '990', o: '993.2', price1: '1013.35', price2: '1014.75', isProfit: true },
        { id: '8', name: 'ADANIENT', date: '2026-02-24', chg: '+3.10', h: '2248', l: '2215.4', o: '2233.6', price1: '2238.1', price2: '2240', isProfit: true },
        { id: '9', name: 'ADANIGREEN', date: '2026-02-24', chg: '+12.10', h: '975.35', l: '955.1', o: '959', price1: '970.25', price2: '971', isProfit: true },
        { id: '10', name: 'ADANIPORTS', date: '2026-02-24', chg: '+3.20', h: '1583.3', l: '1553.4', o: '1574.9', price1: '1573.7', price2: '1575.7', isProfit: true },
    ],
    'NSE Equity': [
        { id: '11', name: 'RELIANCE', date: '2026-02-19', chg: '+15.40', h: '2980', l: '2930', o: '2945', price1: '2956.40', price2: '2958.00', isProfit: true },
        { id: '12', name: 'TCS', date: '2026-02-19', chg: '-10.20', h: '4150', l: '4080', o: '4120', price1: '4120.35', price2: '4122.00', isProfit: false },
    ]
};

const DashboardScreen = ({ navigation }) => {
    const [selectedCategory, setSelectedCategory] = useState('MCX F&O');
    const [searchQuery, setSearchQuery] = useState('');

    const renderMarketItem = ({ item }) => (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => navigation.navigate('OrderDetail', {
                name: item.name + '26FEBFUT',
                isProfit: item.isProfit
            })}
        >
            <View style={styles.marketItem}>
                <View style={styles.itemRow}>
                    <View style={styles.leftCol}>
                        <Text style={styles.assetName}>{item.name}</Text>
                        <Text style={styles.dateText}>{item.date}</Text>
                        <Text style={styles.statText}>
                            Chg:<Text style={{ color: item.isProfit ? '#10B981' : '#EF4444' }}>{item.chg}</Text> H:{item.h}
                        </Text>
                    </View>
                    <View style={styles.rightCol}>
                        <View style={styles.priceRow}>
                            <View style={[styles.priceBox, { backgroundColor: item.isProfit ? '#10B981' : '#EF4444' }]}>
                                <Text style={styles.priceBoxText}>{item.price1}</Text>
                            </View>
                            <View style={[styles.priceBox, { backgroundColor: item.isProfit ? '#10B981' : '#EF4444' }]}>
                                <Text style={styles.priceBoxText}>{item.price2}</Text>
                            </View>
                        </View>
                        <View style={styles.loRow}>
                            <Text style={styles.statText}>L: {item.l}</Text>
                            <Text style={[styles.statText, { marginLeft: 20 }]}>O: {item.o}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <Text style={styles.headerTitle}>Marketwatch</Text>
            </View>

            <View style={styles.tabsWrapper}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.tab, selectedCategory === cat && styles.activeTab]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.tabText, selectedCategory === cat && styles.activeTabText]}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.searchWrapper}>
                <View style={styles.searchContainer}>
                    <Search size={18} color="#666" />
                    <TextInput
                        placeholder="Search & Add"
                        placeholderTextColor="#999"
                        style={styles.searchInput}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <Filter size={18} color="#666" />
                </View>
            </View>

            <FlatList
                data={MARKET_DATA[selectedCategory] || []}
                renderItem={renderMarketItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => <View style={styles.divider} />}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#262626',
    },
    header: {
        backgroundColor: '#1a1a1a',
        paddingVertical: 15,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: 'white',
    },
    tabsWrapper: {
        backgroundColor: 'black',
    },
    tabsScroll: {
        paddingHorizontal: 10,
    },
    tab: {
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 3,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: 'white',
    },
    tabText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#888',
    },
    activeTabText: {
        color: 'white',
    },
    searchWrapper: {
        backgroundColor: 'white',
        padding: 8,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 4,
        paddingHorizontal: 10,
        height: 40,
        borderWidth: 1,
        borderColor: '#eee',
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
        color: '#333',
    },
    listContent: {
        paddingBottom: 20,
    },
    marketItem: {
        padding: 12,
        backgroundColor: 'transparent',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    leftCol: {
        flex: 1,
    },
    assetName: {
        fontSize: 17,
        fontWeight: '800',
        color: 'white',
    },
    dateText: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    statText: {
        fontSize: 12,
        color: '#aaa',
        marginTop: 4,
        fontWeight: '500',
    },
    rightCol: {
        alignItems: 'flex-end',
    },
    priceRow: {
        flexDirection: 'row',
    },
    priceBox: {
        width: 75,
        height: 38,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    priceBoxText: {
        color: 'white',
        fontSize: 15,
        fontWeight: '900',
    },
    loRow: {
        flexDirection: 'row',
        marginTop: 5,
    },
    divider: {
        height: 1,
        backgroundColor: '#444',
    }
});

export default DashboardScreen;
