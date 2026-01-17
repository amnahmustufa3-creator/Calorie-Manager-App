import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BMRResult() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const bmr = Number(params.bmr) || 0;
  const gender = params.gender || 'N/A';
  const age = params.age || 'N/A';

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Your BMR</Text>
        <Text style={styles.bmrValue}>{bmr}</Text>
        <Text style={styles.unit}>Calories / day</Text>

        <View style={styles.divider} />

        <Text style={styles.info}>Gender: {gender}</Text>
        <Text style={styles.info}>Age: {age} years</Text>

        <Text style={styles.description}>
          This is the number of calories your body needs to perform basic life
          functions while resting.
        </Text>

        {/* Button to go to DailyCaloriePlan */}
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: '/DailyCaloriePlan',
              params: { bmr }, // pass only BMR
            })
          }
        >
          <Text style={styles.buttonText}>View Daily Calorie Plan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    elevation: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
  },
  bmrValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#44bd32',
    marginVertical: 10,
  },
  unit: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#ecf0f1',
    marginVertical: 20,
  },
  info: {
    fontSize: 16,
    color: '#34495e',
    marginVertical: 2,
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 15,
  },
  button: {
    marginTop: 25,
    backgroundColor: '#273c75',
    padding: 15,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
