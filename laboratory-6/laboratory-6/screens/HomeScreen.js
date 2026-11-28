import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const products = [
  {
    key: '1',
    title: 'Xbox',
    description: 'A gaming console developed by Microsoft.',
    rating: 5,
  },
  {
    key: '2',
    title: 'PS5',
    description: 'A gaming console developed by Sony.',
    rating: 5,
  },
  {
    key: '3',
    title: 'Nintendo Switch',
    description: 'A portable and home gaming console developed by Nintendo.',
    rating: 4,
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.product}
            onPress={() =>
              navigation.navigate('Product', {
                product: item,
              })
            }
          >
            <Text style={styles.title}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F0F0F0',
  },
  product: {
    borderWidth: 1,
    borderColor: '#999999',
    padding: 12,
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    color: '#333333',
  },
});