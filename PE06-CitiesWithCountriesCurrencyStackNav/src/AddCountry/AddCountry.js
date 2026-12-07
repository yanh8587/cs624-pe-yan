
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function AddCountry({
  navigation,
  addCountry
}) {
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('');

  const submit = () => {
    if (!name.trim() || !currency.trim()) {
      Alert.alert(
        'Error',
        'Please enter country name and currency.'
      );
      return;
    }

    addCountry({
      name: name.trim(),
      currency: currency.trim()
    });

    setName('');
    setCurrency('');

    navigation.navigate('CountriesNav', {
      screen: 'Countries'
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Add Country
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Country Name"
        placeholderTextColor="#777"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Currency"
        placeholderTextColor="#777"
        value={currency}
        onChangeText={setCurrency}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submit}
      >
        <Text style={styles.buttonText}>
          Add Country
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    padding: 20,
    justifyContent: 'center'
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#333'
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 15,
    fontSize: 18,
    marginBottom: 15
  },

  button: {
    backgroundColor: '#2874A6',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center'
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold'
  }
});
