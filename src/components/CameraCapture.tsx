import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';

interface CameraCaptureProps {
    onCapture: (base64Image: string) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
    const [facing, setFacing] = useState<CameraType>('front');
    const [permission, requestPermission] = useCameraPermissions();
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const cameraRef = useRef<CameraView>(null);

    if (!permission) {
        return <View style={styles.loading}><Text>Cargando cámara...</Text></View>;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>Necesitamos acceso a la cámara</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
                    <Text style={styles.permissionButtonText}>Permitir Cámara</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                // Configuración mejorada para mejor detección de rostros
                const photo = await cameraRef.current.takePictureAsync({
                    base64: true,
                    quality: 1.0,  // Máxima calidad
                    skipProcessing: false,  // Procesar la imagen
                });

                if (photo?.base64) {
                    console.log('Photo captured, base64 length:', photo.base64.length);
                    setCapturedImage(`data:image/jpeg;base64,${photo.base64}`);
                    onCapture(photo.base64);
                } else {
                    Alert.alert('Error', 'No se pudo obtener la imagen en base64');
                }
            } catch (error) {
                console.error('Camera capture error:', error);
                Alert.alert('Error', 'No se pudo capturar la foto: ' + error);
            }
        }
    };

    const retake = () => {
        setCapturedImage(null);
        onCapture('');
    };

    const toggleCamera = () => setFacing(current => (current === 'back' ? 'front' : 'back'));

    return (
        <View style={styles.container}>
            <View style={styles.cameraContainer}>
                {capturedImage ? (
                    <Image source={{ uri: capturedImage }} style={styles.preview} resizeMode="cover" />
                ) : (
                    <CameraView
                        ref={cameraRef}
                        style={StyleSheet.absoluteFill}
                        facing={facing}
                        // Configuración para mejor calidad
                        pictureSize="1920x1080"
                    >
                        <View style={styles.overlay}>
                            <View style={styles.instructionBox}>
                                <Text style={styles.instructionText}>📸 Consejos:</Text>
                                <Text style={styles.instructionItem}>• Buena iluminación</Text>
                                <Text style={styles.instructionItem}>• Rostro centrado</Text>
                                <Text style={styles.instructionItem}>• Mirar a la cámara</Text>
                            </View>
                            <View style={styles.faceGuide} />
                        </View>
                        <TouchableOpacity onPress={toggleCamera} style={styles.toggleButton}>
                            <Text style={styles.toggleText}>🔄</Text>
                        </TouchableOpacity>
                    </CameraView>
                )}
            </View>

            <View style={styles.buttonContainer}>
                {capturedImage ? (
                    <TouchableOpacity onPress={retake} style={styles.retakeButton}>
                        <Text style={styles.retakeText}>📷 Tomar otra</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity onPress={takePicture} style={styles.captureButton}>
                        <Text style={styles.captureText}>📸 Capturar Rostro</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { width: '100%', alignItems: 'center' },
    loading: { padding: 40, alignItems: 'center' },
    permissionContainer: { padding: 40, alignItems: 'center', gap: 16 },
    permissionText: { fontSize: 16, textAlign: 'center', color: '#64748b' },
    permissionButton: { backgroundColor: '#2563eb', padding: 12, borderRadius: 8 },
    permissionButtonText: { color: '#fff', fontWeight: '600' },
    cameraContainer: { width: '100%', aspectRatio: 3 / 4, borderRadius: 16, overflow: 'hidden', backgroundColor: '#000' },
    preview: { width: '100%', height: '100%' },
    overlay: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 20 },
    instructionBox: { backgroundColor: 'rgba(0,0,0,0.7)', padding: 12, borderRadius: 8, marginTop: 10 },
    instructionText: { color: '#fff', fontSize: 14, fontWeight: '700', marginBottom: 4 },
    instructionItem: { color: '#fff', fontSize: 12 },
    faceGuide: { width: 200, height: 260, borderWidth: 3, borderColor: '#2563eb', borderRadius: 100, marginBottom: 40 },
    toggleButton: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 20 },
    toggleText: { fontSize: 24 },
    buttonContainer: { marginTop: 16, width: '100%' },
    captureButton: { backgroundColor: '#2563eb', padding: 16, borderRadius: 8, alignItems: 'center' },
    captureText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    retakeButton: { backgroundColor: '#fff', padding: 16, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#e2e8f0' },
    retakeText: { color: '#0f172a', fontSize: 16, fontWeight: '600' },
});
