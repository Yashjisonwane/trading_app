import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    TextInput,
    Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { X } from 'lucide-react-native';

const OrderDetailScreen = ({ route, navigation }) => {
    const { name = 'CRUDEOIL26FEBFUT', isProfit = false } = route.params || {};
    const [activeTab, setActiveTab] = useState('Market');
    const [orderType, setOrderType] = useState('Mega');
    const [lots, setLots] = useState('1');
    const [price, setPrice] = useState('');
    const [stopLoss, setStopLoss] = useState(false);
    const [target, setTarget] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X size={24} color="white" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{name}</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Market' && styles.activeTab]}
                    onPress={() => setActiveTab('Market')}
                >
                    <Text style={[styles.tabText, activeTab === 'Market' && styles.activeTabText]}>Market</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'Order' && styles.activeTab]}
                    onPress={() => setActiveTab('Order')}
                >
                    <Text style={[styles.tabText, activeTab === 'Order' && styles.activeTabText]}>Order</Text>
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
                {/* Radio Buttons */}
                <View style={styles.radioGroup}>
                    <TouchableOpacity style={styles.radioItem} onPress={() => setOrderType('Mini')}>
                        <View style={styles.outerCircle}>
                            {orderType === 'Mini' && <View style={styles.innerCircle} />}
                        </View>
                        <Text style={styles.radioLabel}>Mini</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.radioItem} onPress={() => setOrderType('Mega')}>
                        <View style={styles.outerCircle}>
                            {orderType === 'Mega' && <View style={styles.innerCircle} />}
                        </View>
                        <Text style={styles.radioLabel}>Mega</Text>
                    </TouchableOpacity>
                </View>

                {/* Input Fields */}
                <View style={styles.inputSection}>
                    <Text style={styles.inputLabel}>Lots</Text>
                    <TextInput
                        style={styles.input}
                        value={lots}
                        onChangeText={setLots}
                        keyboardType="numeric"
                        placeholderTextColor="#666"
                    />

                    {activeTab === 'Order' && (
                        <>
                            <Text style={styles.inputLabel}>Price</Text>
                            <TextInput
                                style={styles.input}
                                value={price}
                                onChangeText={setPrice}
                                keyboardType="numeric"
                                placeholderTextColor="#666"
                            />
                        </>
                    )}

                    <View style={styles.switchRow}>
                        <Text style={styles.switchLabel}>Stop Loss</Text>
                        <Switch
                            value={stopLoss}
                            onValueChange={setStopLoss}
                            trackColor={{ false: '#333', true: Colors.primary }}
                        />
                    </View>

                    <View style={styles.switchRow}>
                        <Text style={styles.switchLabel}>Target</Text>
                        <Switch
                            value={target}
                            onValueChange={setTarget}
                            trackColor={{ false: '#333', true: Colors.primary }}
                        />
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionRow}>
                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.danger }]}>
                        <Text style={styles.btnActionText}>{activeTab === 'Market' ? 'Sell @' : 'Place Sell Order'}</Text>
                        <Text style={styles.btnPriceText}>{activeTab === 'Market' ? '5809' : ''}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: Colors.success }]}>
                        <Text style={styles.btnActionText}>{activeTab === 'Market' ? 'Buy @' : 'Place Buy Order'}</Text>
                        <Text style={styles.btnPriceText}>{activeTab === 'Market' ? '5811' : ''}</Text>
                    </TouchableOpacity>
                </View>

                {/* Market Details Table */}
                <View style={styles.detailsGrid}>
                    <DetailRow label="Bid" value="5809" label2="Ask" value2="5811" label3="Last" value3="5809" />
                    <DetailRow label="High" value="5831" label2="Low" value="5750" label3="Change" value="-82.00" isNeg />
                    <DetailRow label="Open" value="5798" label2="Volume" value="6251" label3="Last Traded Qty" value="7" />
                    <DetailRow label="Atp" value="5789.86" label2="Lot Size" value="100" label3="Open Interest" value="12403" />
                    <DetailRow label="Bid Qty" value="362" label2="Ask Qty" value="378" label3="Prev. Close" value="5891" />
                    <DetailRow label="Upper Circuit" value="6126" label2="Lower Circuit" value="5656" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const DetailRow = ({ label, value, label2, value2, label3, value3, isNeg }) => (
    <View style={styles.detailRow}>
        <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>{label}</Text>
            <Text style={styles.detailValue}>{value}</Text>
        </View>
        <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>{label2}</Text>
            <Text style={styles.detailValue}>{value2}</Text>
        </View>
        {label3 && (
            <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>{label3}</Text>
                <Text style={[styles.detailValue, isNeg && { color: Colors.danger }]}>{value3}</Text>
            </View>
        )}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    headerTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: '800',
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#111',
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    activeTab: {
        backgroundColor: 'white',
    },
    tabText: {
        color: '#888',
        fontWeight: '700',
    },
    activeTabText: {
        color: 'black',
    },
    content: {
        padding: 15,
    },
    radioGroup: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    radioItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 20,
    },
    outerCircle: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    innerCircle: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.primary,
    },
    radioLabel: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
    },
    inputSection: {
        marginBottom: 20,
    },
    inputLabel: {
        color: '#888',
        fontSize: 13,
        marginBottom: 5,
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#333',
        color: 'white',
        fontSize: 16,
        paddingVertical: 8,
        marginBottom: 15,
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
        paddingBottom: 10,
    },
    switchLabel: {
        color: '#888',
        fontSize: 14,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    actionBtn: {
        flex: 0.48,
        height: 50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnActionText: {
        color: 'white',
        fontSize: 13,
        fontWeight: '700',
    },
    btnPriceText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '900',
        marginTop: 2,
    },
    detailsGrid: {
        marginTop: 10,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    detailItem: {
        flex: 1,
    },
    detailLabel: {
        color: '#666',
        fontSize: 11,
        marginBottom: 2,
    },
    detailValue: {
        color: 'white',
        fontSize: 14,
        fontWeight: '700',
    }
});

export default OrderDetailScreen;
