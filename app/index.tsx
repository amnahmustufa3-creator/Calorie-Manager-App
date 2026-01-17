import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>
      {/* Icon on top */}
      <MaterialCommunityIcons name="food-apple" size={80} color="#df4010ff" style={styles.icon} />

      <Text style={styles.title}>Calorie Manager</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/BMI')}
      >
        <MaterialCommunityIcons name="scale-bathroom" size={20} color="#fff" style={{ marginRight: 10 }} />
        <Text style={styles.buttonText}>BMI Calculator</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/BMR')}
      >
        <MaterialCommunityIcons name="fire" size={20} color="#fff" style={{ marginRight: 10 }} />
        <Text style={styles.buttonText}>BMR Calculator</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#2c3e50',
  },
  button: {
    flexDirection: 'row', // so icon + text align
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
