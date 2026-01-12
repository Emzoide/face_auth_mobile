import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../services/api';

interface User {
    id: number;
    username: string;
    rol: string;
    activo: boolean;
}

export default function UsersScreen() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadUsers(); }, []);

    const loadUsers = async () => {
        try {
            const response = await api.get('/api/usuarios');
            setUsers(response.data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar los usuarios');
        } finally {
            setLoading(false);
        }
    };

    const renderUser = ({ item }: { item: User }) => (
        <View style={styles.card}>
            <View style={styles.cardContent}>
                <View style={styles.info}>
                    <Text style={styles.username}>{item.username}</Text>
                    <View style={styles.tagRow}>
                        <View style={styles.rolTag}>
                            <Text style={styles.rolText}>{item.rol}</Text>
                        </View>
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
                    data={users}
                    renderItem={renderUser}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyText}>No hay usuarios</Text></View>}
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
    username: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    tagRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    rolTag: { backgroundColor: '#dbeafe', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12 },
    rolText: { fontSize: 10, fontWeight: '600', color: '#1e40af' },
    dot: { width: 8, height: 8, borderRadius: 4, marginLeft: 8 },
    dotActive: { backgroundColor: '#22c55e' },
    dotInactive: { backgroundColor: '#ef4444' },
    status: { fontSize: 12, color: '#64748b', marginLeft: 4 },
    empty: { alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
    emptyText: { color: '#64748b' },
});
