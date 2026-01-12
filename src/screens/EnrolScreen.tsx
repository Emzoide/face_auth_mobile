import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import api from '../services/api';
import { CameraCapture } from '../components/CameraCapture';

export default function EnrolScreen() {
    const [formData, setFormData] = useState({
        dni: '',
        nombres: '',
        apellidos: '',
        fecha_nacimiento: '',
        direccion: '',
    });
    const [image, setImage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        const cleanDni = formData.dni.trim();
        const cleanNombres = formData.nombres.trim();
        const cleanApellidos = formData.apellidos.trim();

        if (!cleanDni || !cleanNombres || !cleanApellidos) {
            Alert.alert('Error', 'Complete los campos obligatorios (DNI, Nombres, Apellidos)');
            return;
        }
        if (!image) {
            Alert.alert('Error', 'Debe capturar una foto del rostro');
            return;
        }

        setIsLoading(true);

        try {
            const payload: any = {
                dni: cleanDni,
                nombres: cleanNombres,
                apellidos: cleanApellidos,
                imagen: image
            };

            if (formData.fecha_nacimiento && formData.fecha_nacimiento.trim()) {
                payload.fecha_nacimiento = formData.fecha_nacimiento.trim();
            }

            if (formData.direccion && formData.direccion.trim()) {
                payload.direccion = formData.direccion.trim();
            }

            await api.post('/api/registrar_persona', payload);

            Alert.alert(
                'Éxito',
                `Persona registrada correctamente\n\nDNI: ${cleanDni}\nNombre: ${cleanNombres} ${cleanApellidos}`,
                [
                    {
                        text: 'OK',
                        onPress: () => {
                            setFormData({ dni: '', nombres: '', apellidos: '', fecha_nacimiento: '', direccion: '' });
                            setImage('');
                        }
                    }
                ]
            );

        } catch (err: any) {
            console.error('Registration error:', err);

            let errorMessage = 'Error al registrar persona';

            if (err.response?.data?.detail) {
                if (typeof err.response.data.detail === 'string') {
                    errorMessage = err.response.data.detail;
                } else if (Array.isArray(err.response.data.detail)) {
                    errorMessage = err.response.data.detail.map((e: any) =>
                        `${e.loc.join('.')}: ${e.msg}`
                    ).join('\n');
                }
            }

            Alert.alert('Error', errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Enrolamiento Biométrico</Text>

                    <View style={styles.row}>
                        <View style={styles.half}>
                            <Text style={styles.label}>DNI *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="12345678"
                                value={formData.dni}
                                onChangeText={(v) => handleChange('dni', v)}
                                keyboardType="numeric"
                                maxLength={8}
                            />
                        </View>
                        <View style={styles.half}>
                            <Text style={styles.label}>Fecha Nac. (opcional)</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="YYYY-MM-DD"
                                value={formData.fecha_nacimiento}
                                onChangeText={(v) => handleChange('fecha_nacimiento', v)}
                            />
                        </View>
                    </View>

                    <View style={styles.row}>
                        <View style={styles.half}>
                            <Text style={styles.label}>Nombres *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Nombres"
                                value={formData.nombres}
                                onChangeText={(v) => handleChange('nombres', v)}
                            />
                        </View>
                        <View style={styles.half}>
                            <Text style={styles.label}>Apellidos *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Apellidos"
                                value={formData.apellidos}
                                onChangeText={(v) => handleChange('apellidos', v)}
                            />
                        </View>
                    </View>

                    <Text style={styles.label}>Dirección (opcional)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Dirección"
                        value={formData.direccion}
                        onChangeText={(v) => handleChange('direccion', v)}
                    />

                    <Text style={styles.label}>Fotografía Facial *</Text>
                    <CameraCapture onCapture={setImage} />

                    <TouchableOpacity
                        onPress={handleSubmit}
                        style={[styles.submitButton, (!image || isLoading) && styles.buttonDisabled]}
                        disabled={!image || isLoading}
                    >
                        {isLoading ? (
                            <View style={styles.loadingRow}>
                                <ActivityIndicator color="#fff" />
                                <Text style={styles.submitText}>  Registrando...</Text>
                            </View>
                        ) : (
                            <Text style={styles.submitText}>💾 Registrar Persona</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    content: { padding: 16 },
    card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, gap: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    cardTitle: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
    row: { flexDirection: 'row', gap: 12 },
    half: { flex: 1 },
    label: { fontSize: 14, fontWeight: '500', color: '#0f172a', marginBottom: 4 },
    input: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#fff' },
    submitButton: { backgroundColor: '#16a34a', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 8 },
    buttonDisabled: { opacity: 0.5 },
    loadingRow: { flexDirection: 'row', alignItems: 'center' },
    submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
