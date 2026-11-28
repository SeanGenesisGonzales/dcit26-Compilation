import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';



export default function App() {

  const [text, setText] = useState('');
  const [items, setItems] = useState([]);


  const addItem = () => {
    const trimmed = text.trim();
    if (trimmed === '') return; 

    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), title: trimmed },
    ]);
    setText('');
  };

  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.item}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{index + 1}</Text>
        </View>
        <Text style={styles.itemText}>{item.title}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
     
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter Item"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addItem}
          returnKeyType="done"
        />
        <View style={styles.buttonWrapper}>
          <Button title="ADD" onPress={addItem} color="#2196F3" />
        </View>
      </View>

      
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.list}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 20 : 60,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#bdbdbd',
    borderRadius: 4,
    paddingHorizontal: 12,
    fontSize: 16,
    marginRight: 10,
  },
  buttonWrapper: {
    width: 70,
  },
  list: {
    marginTop: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 10,
    elevation: 2, 
    
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  badge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  badgeText: {
    fontWeight: 'bold',
    fontSize: 13,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
});
