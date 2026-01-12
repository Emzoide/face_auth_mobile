import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { CameraCapture } from '../components/CameraCapture';

interface ResultData {
    dni: string;
    similarity: number;
    pad: string;
    decision: string;
    message: string;
}

export default function VerificationScreen() {
    const [dni, setDni] = useState('');
    const [image, setImage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<ResultData | null>(null);

    const handleVerify = async () => {
        const cleanDni = dni.trim();

        if (!cleanDni) {
            Alert.alert('Error', 'Ingrese un DNI');
            return;
        }
        if (!image) {
            Alert.alert('Error', 'Capture una imagen');
            return;
        }

        setIsLoading(true);

        try {
            const response = await api.post('/api/verificar', {
                dni: cleanDni,
                imagen: image
            });

            setResult(response.data);
        } catch (err: any) {
            console.error('Verification error:', err);

            let errorMessage = 'Error en la verificación';

            if (err.response?.status === 404) {
                errorMessage = `DNI ${cleanDni} no encontrado. Debe registrarse primero.`;
            } else if (err.response?.data?.detail) {
                errorMessage = err.response.data.detail;
            }

            Alert.alert('Error', errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const resetVerification = () => {
        setResult(null);
        setImage('');
        setDni('');
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                {result ? (
                    <View style={[styles.resultCard, result.decision === 'ACCEPT' ? styles.successCard : styles.errorCard]}>
                        <Text style={styles.resultIcon}>{result.decision === 'ACCEPT' ? '✅' : '❌'}</Text>
                        <Text style={[styles.resultTitle, result.decision === 'ACCEPT' ? styles.successText : styles.errorText]}>
                            {result.decision === 'ACCEPT' ? 'APROBADO' : 'RECHAZADO'}
                        </Text>
                        <Text style={styles.resultMessage}>{result.message}</Text>

                        <View style={styles.statsRow}>
                            <View style={styles.statBox}>
                                <Text style={styles.statLabel}>Similitud</Text>
                                <Text style={styles.statValue}>{(result.similarity * 100).toFixed(1)}%</Text>
                            </View>
                            <View style={styles.statBox}>
                                <Text style={styles.statLabel}>Prueba de Vida</Text>
                                <Text style={[styles.statValue, result.pad === 'real' ? styles.successText : styles.errorText]}>
                                    {result.pad === 'real' ? 'REAL' : 'FAKE'}
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity onPress={resetVerification} style={styles.resetButton}>
                            <Text style={styles.resetText}>🔄 Nueva Verificación</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Verificación de Identidad</Text>

                        <Text style={styles.label}>DNI</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ingrese DNI (8 dígitos)"
                            value={dni}
                            onChangeText={setDni}
                            keyboardType="numeric"
                            maxLength={8}
                        />

                        <Text style={styles.label}>Captura Biométrica</Text>
                        <CameraCapture onCapture={setImage} />

                        <TouchableOpacity
                            onPress={handleVerify}
                            style={[styles.verifyButton, (!image || isLoading) && styles.buttonDisabled]}
                            disabled={!image || isLoading}
                        >
                            {isLoading ? (
                                <View style={styles.loadingRow}>
                                    <ActivityIndicator color="#fff" />
                                    <Text style={styles.verifyText}>  Verificando...</Text>
                                </View>
                            ) : (
                                <Text style={styles.verifyText}>🔍 Verificar Identidad</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    content: { padding: 16 },
    card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, gap: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    cardTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
    label: { fontSize: 14, fontWeight: '500', color: '#0f172a' },
    input: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, padding: 12, fontSize: 16 },
    verifyButton: { backgroundColor: '#2563eb', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 8 },
    buttonDisabled: { opacity: 0.5 },
    loadingRow: { flexDirection: 'row', alignItems: 'center' },
    verifyText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    resultCard: { backgroundColor: '#fff', borderRadius: 12, padding: 32, alignItems: 'center', borderWidth: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    successCard: { borderColor: '#16a34a', backgroundColor: '#f0fdf4' },
    errorCard: { borderColor: '#dc2626', backgroundColor: '#fef2f2' },
    resultIcon: { fontSize: 80, marginBottom: 16 },
    resultTitle: { fontSize: 36, fontWeight: '700', marginBottom: 8 },
    successText: { color: '#16a34a' },
    errorText: { color: '#dc2626' },
    resultMessage: { fontSize: 16, color: '#64748b', textAlign: 'center', marginBottom: 24 },
    statsRow: { flexDirection: 'row', gap: 16, width: '100%', marginBottom: 24 },
    statBox: { flex: 1, backgroundColor: '#fff', padding: 16, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', alignItems: 'center' },
    statLabel: { fontSize: 10, color: '#64748b', fontWeight: '600', textTransform: 'uppercase', marginBottom: 4 },
    statValue: { fontSize: 20, fontWeight: '700' },
    resetButton: { backgroundColor: '#fff', padding: 16, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0', width: '100%', alignItems: 'center' },
    resetText: { color: '#0f172a', fontSize: 16, fontWeight: '600' },
});
