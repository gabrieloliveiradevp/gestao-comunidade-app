import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';

function HeaderLogo() {
  return (
    <View style={styles.logoContainer}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#1E2638',
          borderBottomWidth: 1,
          borderBottomColor: '#2A344D',
          height: 60,
        },
        headerTitleAlign: 'center',
        headerTitle: () => <HeaderLogo />,
        tabBarStyle: {
          backgroundColor: '#1E2638',
          borderTopColor: '#2A344D',
        },
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
        }}
      />
      <Tabs.Screen
        name="escala"
        options={{
          title: 'Escala',
        }}
      />
      <Tabs.Screen
        name="eventos"
        options={{
          title: 'Eventos',
        }}
      />
      <Tabs.Screen
        name="faq"
        options={{
          title: 'FAQ',
        }}
      />
      <Tabs.Screen
        name="restrito"
        options={{
          title: 'Restrito',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 36,
    height: 36,
  },
});