import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { io, Socket } from 'socket.io-client';
import { API_BASE_URL } from '../services/api';

interface Location {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export default function MapScreen({ route }: { route: { params: { shipmentId: string } } }) {
  const { shipmentId } = route.params;
  const [driverLocation, setDriverLocation] = useState<Location | null>(null);
  const [routeHistory, setRouteHistory] = useState<Location[]>([]);
  const [connected, setConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    const socket = io(API_BASE_URL, { transports: ['websocket'] });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.emit('track_shipment', { shipmentId });

    socket.on('location_update', (data: Location) => {
      setDriverLocation(data);
      setRouteHistory((prev) => [...prev, data]);
      mapRef.current?.animateToRegion({
        latitude: data.latitude,
        longitude: data.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }, 500);
    });

    return () => { socket.disconnect(); };
  }, [shipmentId]);

  if (!driverLocation) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1E3A5F" />
        <Text style={styles.loadingText}>Waiting for driver location...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.statusBadge, { backgroundColor: connected ? '#28A745' : '#DC3545' }]}>
        <Text style={styles.statusText}>{connected ? '● Live' : '○ Reconnecting...'}</Text>
      </View>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: driverLocation.latitude,
          longitude: driverLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker coordinate={driverLocation} title="Driver" description={`Shipment #${shipmentId}`} />
        {routeHistory.length > 1 && (
          <Polyline coordinates={routeHistory} strokeColor="#1E3A5F" strokeWidth={3} />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 12, color: '#666' },
  statusBadge: { position: 'absolute', top: 12, left: 12, zIndex: 10, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  statusText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
});
