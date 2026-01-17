import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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

export default function BMR() {
  const router = useRouter();

  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const calculateBMR = () => {
    const a = Number(age);
    const h = Number(height);
    const w = Number(weight);

    if (!a || !h || !w) {
      alert('Please fill all fields');
      return;
    }

    let bmr = 0;

    // Mifflin-St Jeor Formula
    if (gender === 'male') {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    // 👉 Result screen pe bhejna
    router.push({
      pathname: './BMRResult',
      params: {
        bmr: Math.round(bmr),
        gender,
        age,
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
          {/* Icon on top */}
      <MaterialCommunityIcons name="fire" size={80} color="#e23b08" style={styles.icon} />
        <Text style={styles.title}>BMR Calculator</Text>

        {/* Gender */}
        <View style={styles.genderRow}>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'male' && styles.active]}
            onPress={() => setGender('male')}
          >
            <Text>Male</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.genderBtn, gender === 'female' && styles.active]}
            onPress={() => setGender('female')}
          >
            <Text>Female</Text>
          </TouchableOpacity>
        </View>

        {/* Inputs */}
        <TextInput style={styles.input} placeholder="Age (years)" keyboardType="numeric" value={age} onChangeText={setAge} />
        <TextInput style={styles.input} placeholder="Height (cm)" keyboardType="numeric" value={height} onChangeText={setHeight} />
        <TextInput style={styles.input} placeholder="Weight (kg)" keyboardType="numeric" value={weight} onChangeText={setWeight} />

        <TouchableOpacity style={styles.button} onPress={calculateBMR}>
          <Text style={styles.buttonText}>Calculate BMR</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f5f6fa',
  },
  icon: {
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
  },
  genderRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  genderBtn: {
    padding: 12,
    borderRadius: 25,
    backgroundColor: '#dcdde1',
    marginHorizontal: 10,
    width: 120,
    alignItems: 'center',
  },
  active: {
    backgroundColor: '#4cd137',
  },
  input: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  button: {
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