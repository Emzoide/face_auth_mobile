import React from 'react';
import { View, Text, TextInput, TextInputProps, StyleSheet, TextStyle } from 'react-native';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export function Input({ label, error, style, ...props }: InputProps) {
    return (
        <View style={styles.container}>
            {label ? (
                <Text style={styles.label}>{label}</Text>
            ) : null}
            <TextInput
                style={[styles.input, error ? styles.inputError : null, style as TextStyle]}
                placeholderTextColor="#94a3b8"
                {...props}
            />
            {error ? (
                <Text style={styles.error}>{error}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#0f172a',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        color: '#0f172a',
        backgroundColor: '#ffffff',
    },
    inputError: {
        borderColor: '#ef4444',
    },
    error: {
        fontSize: 12,
        color: '#ef4444',
        marginTop: 4,
    },
});
