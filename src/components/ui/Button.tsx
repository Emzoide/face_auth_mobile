import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle, View } from 'react-native';

interface ButtonProps {
    children: React.ReactNode;
    onPress: () => void;
    variant?: 'default' | 'outline' | 'secondary' | 'destructive' | 'ghost';
    disabled?: boolean;
    loading?: boolean;
    style?: ViewStyle;
}

export function Button({
    children,
    onPress,
    variant = 'default',
    disabled = false,
    loading = false,
    style
}: ButtonProps) {
    const getVariantStyle = () => {
        switch (variant) {
            case 'outline': return styles.outline;
            case 'secondary': return styles.secondary;
            case 'destructive': return styles.destructive;
            case 'ghost': return styles.ghost;
            default: return styles.default;
        }
    };

    const getTextStyle = () => {
        switch (variant) {
            case 'outline':
            case 'secondary':
            case 'ghost':
                return styles.textDark;
            default:
                return styles.textLight;
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[styles.base, getVariantStyle(), disabled ? styles.disabled : null, style]}
        >
            {loading ? (
                <ActivityIndicator color={variant === 'default' ? '#fff' : '#2563eb'} />
            ) : (
                typeof children === 'string' ? (
                    <Text style={[styles.text, getTextStyle()]}>{children}</Text>
                ) : (
                    children
                )
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    base: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    default: {
        backgroundColor: '#2563eb',
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    secondary: {
        backgroundColor: '#f1f5f9',
    },
    destructive: {
        backgroundColor: '#ef4444',
    },
    ghost: {
        backgroundColor: 'transparent',
    },
    disabled: {
        opacity: 0.5,
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
    textLight: {
        color: '#ffffff',
    },
    textDark: {
        color: '#0f172a',
    },
});
