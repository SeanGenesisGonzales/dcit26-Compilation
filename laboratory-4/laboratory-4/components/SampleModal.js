import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  ScrollView,
  Button,
  StyleSheet,
} from 'react-native';

const LONG_TEXT = `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Semper eget duis at tellus at urna condimentum mattis pellentesque. Ut diam quam nulla porttitor massa id neque. Natoque penatibus et magnis dis parturient montes nascetur ridiculus mus. Condimentum mattis pellentesque id nibh tortor id aliquet lectus.

Sed adipiscing diam donec adipiscing tristique risus nec feugiat in. Tortor aliquam nulla facilisi cras fermentum. Nibh nisl condimentum id venenatis. Id aliquet risus feugiat in. Suspendisse in est ante in nibh mauris. Auctor elit sed vulputate mi sit amet mauris commodo quis. Pulvinar mattis nunc sed blandit libero volutpat sed cras ornare. Quam elementum pulvinar etiam non quam.

Sed augue lacus viverra vitae congue eu. Enim neque volutpat ac tincidunt vitae semper quis. Pretium fusce id velit ut tortor pretium. Rhoncus dolor purus non enim praesent elementum facilisis leo. Scelerisque mauris pellentesque pulvinar pellentesque habitant.

Pellentesque elit eget gravida cum sociis natoque penatibus. Tincidunt lobortis feugiat vivamus at. Amet consectetur adipiscing elit pellentesque habitant morbi tristique senectus. Mattis aliquam faucibus purus in massa tempor nec feugiat nisl. Faucibus ornare suspendisse sed nisi lacus sed viverra tellus. Ut tellus elementum sagittis vitae et leo duis ut diam.

Egestas erat imperdiet sed euismod nisi porta lorem mollis. Nunc consequat interdum varius sit amet mattis vulputate enim. Vitae suscipit tellus mauris a diam maecenas sed enim. Aliquam etiam erat velit scelerisque in dictum non consectetur a. Cursus mattis molestie a iaculis at erat pellentesque adipiscing commodo.`;

export default function SampleModal({ visible, onClose }) {
  return (
    <Modal
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.container}>

        <Image
          style={styles.image}
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          resizeMode="contain"
        />

       
        <ScrollView style={styles.scroll}>
          <Text style={styles.text}>{LONG_TEXT}</Text>
        </ScrollView>

        
        <View style={styles.buttonWrapper}>
          <Button title="CLOSE" color="red" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 18,
    backgroundColor: '#20232a',
    marginBottom: 20,
  },
  scroll: {
    flex: 1,
    alignSelf: 'stretch',
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: '#222',
    textAlign: 'justify',
  },
  buttonWrapper: {
    width: 90,
    marginTop: 16,
  },
});
