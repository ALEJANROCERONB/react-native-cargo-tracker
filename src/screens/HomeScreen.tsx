import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator, RefreshControl,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';
import { api } from '../services/api';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Shipment {
  id: string;
  origin: string;
  destination: string;
  status: 'pending' | 'in_transit' | 'delivered';
  driver: string;
  cargo: string;
}

const STATUS_COLORS = {
  pending: '#FFA500',
  in_transit: '#1E3A5F',
  delivered: '#28A745',
};

export default function HomeScreen({ navigation }: { navigation: HomeScreenNavigationProp }) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchShipments = async () => {
    try {
      const data = await api.getShipments();
      setShipments(data);
    } catch (error) {
      console.error('Failed to fetch shipments:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchShipments(); }, []);

  const renderItem = ({ item }: { item: Shipment }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ShipmentDetail', { shipmentId: item.id })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardId}>#{item.id}</Text>
        <View style={[styles.badge, { backgroundColor: STATUS_COLORS[item.status] }]}>
          <Text style={styles.badgeText}>{item.status.replace('_', ' ').toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.route}>{item.origin} → {item.destination}</Text>
      <Text style={styles.sub}>Driver: {item.driver}</Text>
      <Text style={styles.sub}>Cargo: {item.cargo}</Text>
      <TouchableOpacity
        style={styles.trackBtn}
        onPress={() => navigation.navigate('Map', { shipmentId: item.id })}
      >
        <Text style={styles.trackBtnText}>📍 Track Live</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (loading) return <ActivityIndicator style={styles.loader} size="large" color="#1E3A5F" />;

  return (
    <View style={styles.container}>
      <FlatList
        data={shipments}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchShipments(); }} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No shipments found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  loader: { flex: 1 },
  list: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardId: { fontWeight: 'bold', fontSize: 16, color: '#1E3A5F' },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  route: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 4 },
  sub: { fontSize: 12, color: '#666', marginBottom: 2 },
  trackBtn: { marginTop: 10, backgroundColor: '#1E3A5F', borderRadius: 8, padding: 8, alignItems: 'center' },
  trackBtnText: { color: '#fff', fontWeight: '600' },
  empty: { textAlign: 'center', color: '#999', marginTop: 40 },
});
