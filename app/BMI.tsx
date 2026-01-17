import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function BMI() {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  // ✅ ONLY THIS FUNCTION IS CORRECTED
  const calculateBMI = () => {
    const hCm = parseFloat(height);
    const wKg = parseFloat(weight);

    if (!hCm || !wKg || hCm <= 0 || wKg <= 0) {
      alert('Please enter valid height and weight');
      return;
    }

    const hMeter = hCm / 100;
    const bmi = wKg / (hMeter * hMeter);

    router.push({
      pathname: '/BMIResult',
      params: { bmi: bmi.toFixed(1) },
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Icon on top */}
        <MaterialCommunityIcons
          name="scale-bathroom"
          size={80}
          color="#6277bb"
          style={styles.icon}
        />

        <Text style={styles.title}>BMI Calculator</Text>

        <TextInput
          style={styles.input}
          placeholder="Age"
          keyboardType="numeric"
          value={age}
          onChangeText={setAge}
        />

        <View style={styles.genderRow}>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'Male' && styles.selected]}
            onPress={() => setGender('Male')}
          >
            <Text>Male</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.genderBtn, gender === 'Female' && styles.selected]}
            onPress={() => setGender('Female')}
          >
            <Text>Female</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Height (cm)"
          keyboardType="numeric"
          value={height}
          onChangeText={setHeight}
        />

        <TextInput
          style={styles.input}
          placeholder="Weight (kg)"
          keyboardType="numeric"
          value={weight}
          onChangeText={setWeight}
        />

        <TouchableOpacity style={styles.button} onPress={calculateBMI}>
          <Text style={styles.buttonText}>Calculate BMI</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 10 },

  icon: {
    alignSelf: 'center',
    marginBottom: 10,
  },

  genderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  genderBtn: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  selected: { backgroundColor: '#d0e8ff' },
  button: { backgroundColor: '#2ecc71', padding: 15, borderRadius: 8, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});
