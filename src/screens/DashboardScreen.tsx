import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import api from '../services/api';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Dashboard: undefined;
    Verification: undefined;
    Enrol: undefined;
    Users: undefined;
    Centers: undefined;
};

interface DashboardMetrics {
    nombre_centro?: string;
    fecha_datos?: string;
    total_verificaciones: number;
    tasa_aceptacion: number;
    usuarios_activos: number;
}

export default function DashboardScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const [loading, setLoading] = useState(true);

    const menuItems = [
        { title: 'Verificar Identidad', desc: 'Verificar rostro de elector', route: 'Verification' as const, roles: ['ADMIN', 'SUPERVISOR', 'OPERADOR'] },
        { title: 'Registrar Elector', desc: 'Enrolar nuevo elector', route: 'Enrol' as const, roles: ['ADMIN', 'SUPERVISOR'] },
        { title: 'Gestionar Usuarios', desc: 'Administrar operadores', route: 'Users' as const, roles: ['ADMIN'] },
        { title: 'Centros de Votación', desc: 'Administrar centros', route: 'Centers' as const, roles: ['ADMIN'] },
    ];

    const filteredItems = menuItems.filter(item => item.roles.includes(user?.rol || ''));

    const fetchMetrics = async () => {
        try {
            const response = await api.get('/api/admin/dashboard/metrics');
            setMetrics(response.data);
        } catch (error) {
            console.error('Error fetching metrics:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchMetrics();
    }, []);

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchMetrics();
    }, []);

    return (
        <ScrollView
            style={styles.container}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            <View style={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.title}>Dashboard</Text>
                        <Text style={styles.centerName}>
                            {metrics?.nombre_centro || (user?.rol === 'SUPERVISOR' ? 'Mi Centro' : 'Global')}
                        </Text>
                        <Text style={styles.subtitle}>
                            {metrics?.fecha_datos ? `Datos del ${metrics.fecha_datos}` : `Bienvenido, ${user?.username}`}
                        </Text>
                    </View>
                    <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                        <Text style={styles.logoutText}>Salir</Text>
                    </TouchableOpacity>
                </View>

                {loading && !refreshing ? (
                    <ActivityIndicator size="large" color="#2563eb" style={{ marginVertical: 20 }} />
                ) : (
                    <>
                        <Text style={styles.statsTitle}>Estadísticas de Hoy</Text>
                        <View style={styles.statsRow}>
                            <View style={styles.statCard}>
                                <Text style={styles.statNum}>{metrics?.total_verificaciones || 0}</Text>
                                <Text style={styles.statLabel}>Verificaciones</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={[styles.statNum, { color: '#16a34a' }]}>{metrics?.tasa_aceptacion.toFixed(0) || 0}%</Text>
                                <Text style={styles.statLabel}>Aceptación</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={[styles.statNum, { color: '#f59e0b' }]}>{metrics?.usuarios_activos || 0}</Text>
                                <Text style={styles.statLabel}>Activos</Text>
                            </View>
                        </View>
                    </>
                )}

                <View style={styles.menuList}>
                    {filteredItems.map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => navigation.navigate(item.route)} style={styles.menuCard}>
                            <View style={styles.menuContent}>
                                <View style={styles.menuText}>
                                    <Text style={styles.menuTitle}>{item.title}</Text>
                                    <Text style={styles.menuDesc}>{item.desc}</Text>
                                </View>
                                <Text style={styles.arrow}>›</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    content: { padding: 16 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    title: { fontSize: 28, fontWeight: '700', color: '#0f172a' },
    centerName: { fontSize: 16, fontWeight: '600', color: '#2563eb', marginTop: 4 },
    subtitle: { color: '#64748b', marginTop: 2 },
    logoutBtn: { backgroundColor: '#fef2f2', padding: 12, borderRadius: 8 },
    logoutText: { color: '#dc2626', fontWeight: '600' },
    menuList: { gap: 12, marginTop: 24 },
    menuCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
    menuContent: { flexDirection: 'row', alignItems: 'center' },
    menuText: { flex: 1 },
    menuTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    menuDesc: { fontSize: 14, color: '#64748b', marginTop: 2 },
    arrow: { fontSize: 32, color: '#94a3b8' },
    statsTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 16 },
    statsRow: { flexDirection: 'row', gap: 12 },
    statCard: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
    statNum: { fontSize: 24, fontWeight: '700', color: '#2563eb' },
    statLabel: { fontSize: 11, color: '#64748b', marginTop: 4, textTransform: 'uppercase' },
});
