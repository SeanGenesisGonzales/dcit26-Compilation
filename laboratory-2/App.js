import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>
      <Text style={styles.header}>
        Name:
      </Text>
      <Text style={styles.text}>
        Sean Genesis M. Gonzales
      </Text>

      <Text style={styles.header}>
        Age:
      </Text>
      <Text style={styles.text}>
        20
      </Text>

      <Text style={styles.header}>
        Course/Year/Section:
      </Text>
      <Text style={styles.text}>
        BS in Computer Science / 3rd Year / Block - 4
      </Text>

      <Text style={styles.header}>
        About me:
      </Text>
      <Text style={styles.text}>
        A student from Cavite State University, Indang Campus. Aspiring to be a full-stack software engineer.
      </Text>

      <Text style={styles.header}>
        Achievements:
      </Text>
      <Text>
        - Ate 3 times today 
      </Text>
      <Text>
        - Slept 8 hours
      </Text>
      <Text style={styles.text}>
        - finish laboratory 2 :-)
      </Text>

      <Text style={styles.header}>
        Skills:
      </Text>
      <Text>
        - React JS
      </Text>
      <Text>
        - Tailwind CSS
      </Text>
      <Text>
        - Express JS
      </Text>
      <Text>
        - Supabase (PostgreSQL)
      </Text>
      <Text>
        - MySQL
      </Text>
      <Text style={styles.text}>
        - RESTful API design
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    padding: 8,
    textAlign: "start",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    justifyContent: 'center',
    margin: 50,
  },
  header: {

    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'start',
  },
  text: {
    marginBottom: 10,
  }
});
