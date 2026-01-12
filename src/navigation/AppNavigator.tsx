import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import VerificationScreen from '../screens/VerificationScreen';
import EnrolScreen from '../screens/EnrolScreen';
import UsersScreen from '../screens/UsersScreen';
import CentersScreen from '../screens/CentersScreen';

export type RootStackParamList = {
    Login: undefined;
    Dashboard: undefined;
    Verification: undefined;
    Enrol: undefined;
    Users: undefined;
    Centers: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator size="large" color="#2563eb" />
                <Text>Cargando...</Text>
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator>
                {!isAuthenticated ? (
                    <Stack.Screen
                        name="Login"
                        component={LoginScreen}
                        options={{ headerShown: false }}
                    />
                ) : (
                    <>
                        <Stack.Screen
                            name="Dashboard"
                            component={DashboardScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Verification"
                            component={VerificationScreen}
                            options={{ title: 'Verificación' }}
                        />
                        <Stack.Screen
                            name="Enrol"
                            component={EnrolScreen}
                            options={{ title: 'Registro' }}
                        />
                        <Stack.Screen
                            name="Users"
                            component={UsersScreen}
                            options={{ title: 'Usuarios' }}
                        />
                        <Stack.Screen
                            name="Centers"
                            component={CentersScreen}
                            options={{ title: 'Centros' }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8fafc'
    },
});
