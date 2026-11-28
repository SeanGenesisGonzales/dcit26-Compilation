import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ProductScreen({ route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {product.title}
      </Text>

      <Text style={styles.text}>
        Rating: {product.rating}/5
      </Text>

      <Text style={styles.text}>
        {product.description}
      </Text>

      <Text style={styles.text}>
        Key: {product.key}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F0F0F0',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  text: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 5,
  },
});