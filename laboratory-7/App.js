import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();

const theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#2DD4BF',
    background: '#0F172A',
    card: '#0F172A',
    text: '#FFFFFF',
    border: '#263449',
  },
};

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />

      <NavigationContainer theme={theme}>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0F172A',
            },
            headerTintColor: '#2DD4BF',
            headerTitleAlign: 'left',
            headerTitleStyle: {
              fontSize: 20,
              fontWeight: 'bold',
              color: '#FFFFFF',
            },
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: '#0F172A',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              headerLeft: () => (
                <TouchableOpacity
                  style={styles.menuButton}
                  onPress={() => setDrawerOpen(true)}
                  accessibilityLabel="Open menu"
                  accessibilityRole="button"
                >
                  <View style={styles.line} />
                  <View style={[styles.line, { width: 15 }]} />
                  <View style={styles.line} />
                </TouchableOpacity>
              ),
            }}
          />

          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>

      <Modal
        visible={drawerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.overlay}>
          <Pressable
            style={styles.backdrop}
            onPress={() => setDrawerOpen(false)}
          />

          <SafeAreaView style={styles.drawer}>
            

            <Text style={styles.menuLabel}>NAVIGATION</Text>

            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => setDrawerOpen(false)}
            >
              <Text style={styles.drawerIcon}>⌂</Text>
              <Text style={styles.drawerText}>Home</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                DCIT 26 Laboratory
              </Text>
              <Text style={styles.version}>Version 1.0</Text>
            </View>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#1E293B',
    borderRadius: 12,
  },
  line: {
    width: 20,
    height: 2,
    backgroundColor: '#2DD4BF',
    marginVertical: 2,
    borderRadius: 2,
  },
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  drawer: {
    width: '78%',
    maxWidth: 320,
    backgroundColor: '#0F172A',
    padding: 20,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
  },

  menuLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 12,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#153B40',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2DD4BF',
  },
  drawerIcon: {
    color: '#2DD4BF',
    fontSize: 24,
    marginRight: 12,
  },
  drawerText: {
    color: '#2DD4BF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 15,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  version: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
  },
});