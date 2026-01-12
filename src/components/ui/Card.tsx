import React from 'react';
import { View, Text, ViewProps, StyleSheet } from 'react-native';

interface CardProps extends ViewProps {
    children: React.ReactNode;
}

export function Card({ children, style, ...props }: CardProps) {
    return (
        <View style={[styles.card, style]} {...props}>
            {children}
        </View>
    );
}

export function CardHeader({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
        <View style={[styles.header, style]}>
            {children}
        </View>
    );
}

export function CardTitle({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
        <Text style={[styles.title, style]}>
            {children}
        </Text>
    );
}

export function CardDescription({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
        <Text style={[styles.description, style]}>
            {children}
        </Text>
    );
}

export function CardContent({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
        <View style={[styles.content, style]}>
            {children}
        </View>
    );
}

export function CardFooter({ children, style }: { children: React.ReactNode; style?: any }) {
    return (
        <View style={[styles.footer, style]}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    header: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#0f172a',
    },
    description: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 4,
    },
    content: {
        padding: 16,
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
    },
});
