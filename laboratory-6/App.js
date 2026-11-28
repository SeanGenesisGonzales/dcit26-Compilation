import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import ProductScreen from './screens/ProductScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#FFFFFF',
            },
            headerTintColor: '#333333',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerTitleAlign: 'left',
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
                  <View style={styles.line} />
                  <View style={styles.line} />
                </TouchableOpacity>
              ),
            }}
          />

          <Stack.Screen
            name="Product"
            component={ProductScreen}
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
            <TouchableOpacity
              style={styles.drawerItem}
              onPress={() => setDrawerOpen(false)}
            >
              <Text style={styles.drawerText}>
                Home
              </Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </Modal>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  menuButton: {
    width: 32,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  line: {
    width: 20,
    height: 2,
    backgroundColor: '#333333',
    marginVertical: 2,
  },
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  drawer: {
    width: '75%',
    maxWidth: 300,
    height: '100%',
    backgroundColor: '#FFFFFF',
    padding: 10,
  },
  drawerItem: {
    backgroundColor: '#D9EBFC',
    padding: 15,
    borderRadius: 4,
    marginTop: 10,
  },
  drawerText: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: '500',
  },
});