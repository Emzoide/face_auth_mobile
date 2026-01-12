import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../services/api';

interface Center {
    id: number;
    nombre: string;
    direccion: string;
    activo: boolean;
}

export default function CentersScreen() {
    const [centers, setCenters] = useState<Center[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadCenters(); }, []);

    const loadCenters = async () => {
        try {
            const response = await api.get('/api/centros');
            setCenters(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar los centros');
        } finally {
            setLoading(false);
        }
    };

    const renderCenter = ({ item }: { item: Center }) => (
        <View style={styles.card}>
            <View style={styles.cardContent}>
                <View style={styles.info}>
                    <Text style={styles.name}>{item.nombre}</Text>
                    <Text style={styles.address}>{item.direccion || 'Sin dirección'}</Text>
                    <View style={styles.statusRow}>
                        <View style={[styles.dot, item.activo ? styles.dotActive : styles.dotInactive]} />
                        <Text style={styles.status}>{item.activo ? 'Activo' : 'Inactivo'}</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            {loading ? (
                <View style={styles.empty}><Text>Cargando...</Text></View>
            ) : (
                <FlatList
                    data={centers}
                    renderItem={renderCenter}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyText}>No hay centros</Text></View>}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    list: { padding: 16, paddingBottom: 100 },
    card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
    cardContent: { flexDirection: 'row', alignItems: 'center' },
    info: { flex: 1 },
    name: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    address: { fontSize: 14, color: '#64748b', marginTop: 2 },
    statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    dotActive: { backgroundColor: '#22c55e' },
    dotInactive: { backgroundColor: '#ef4444' },
    status: { fontSize: 12, color: '#64748b', marginLeft: 4 },
    empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
    emptyText: { color: '#64748b' },
});
