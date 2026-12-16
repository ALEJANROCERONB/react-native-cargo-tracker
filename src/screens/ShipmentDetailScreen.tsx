import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { api } from '../services/api';

interface ShipmentDetail {
  id: string;
  origin: string;
  destination: string;
  status: string;
  driver: string;
  driverPhone: string;
  cargo: string;
  weight: string;
  estimatedDelivery: string;
  timeline: { event: string; time: string; done: boolean }[];
}

export default function ShipmentDetailScreen({ route }: { route: { params: { shipmentId: string } } }) {
  const { shipmentId } = route.params;
  const [detail, setDetail] = useState<ShipmentDetail | null>(null);

  useEffect(() => {
    api.getShipmentDetail(shipmentId).then(setDetail);
  }, [shipmentId]);

  if (!detail) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.label}>Route</Text>
        <Text style={styles.value}>{detail.origin} → {detail.destination}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Cargo</Text>
        <Text style={styles.value}>{detail.cargo} · {detail.weight}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Estimated Delivery</Text>
        <Text style={styles.value}>{detail.estimatedDelivery}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Driver</Text>
        <Text style={styles.value}>{detail.driver}</Text>
        <TouchableOpacity onPress={() => Linking.openURL(`tel:${detail.driverPhone}`)}>
          <Text style={styles.phone}>📞 {detail.driverPhone}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Timeline</Text>
        {detail.timeline.map((event, i) => (
          <View key={i} style={styles.timelineItem}>
            <Text style={[styles.dot, { color: event.done ? '#28A745' : '#ccc' }]}>●</Text>
            <View>
              <Text style={[styles.timelineEvent, !event.done && styles.dimmed]}>{event.event}</Text>
              <Text style={styles.timelineTime}>{event.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 16 },
  section: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 1 },
  label: { fontSize: 11, color: '#999', fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
  value: { fontSize: 15, color: '#1E3A5F', fontWeight: '600' },
  phone: { color: '#1E3A5F', marginTop: 6, fontWeight: '600' },
  timelineItem: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 10, gap: 10 },
  dot: { fontSize: 20, lineHeight: 22 },
  timelineEvent: { fontWeight: '600', color: '#333' },
  timelineTime: { fontSize: 11, color: '#999', marginTop: 2 },
  dimmed: { color: '#bbb' },
});
