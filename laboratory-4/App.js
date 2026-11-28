import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import SampleModal from './components/SampleModal';

export default function App() {
  // Controls whether the modal is shown
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Button at the center of the screen */}
      <Button
        title="CLICK ME"
        color="#2196F3"
        onPress={() => setModalVisible(true)}
      />

      {/* SampleModal pops up when the button is pressed */}
      <SampleModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
