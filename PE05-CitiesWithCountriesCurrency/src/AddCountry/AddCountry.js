
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function AddCountry({ navigation, addCountry }) {
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('');

  const submit = () => {
    if (name.trim() === '' || currency.trim() === '') {
      return;
    }

    addCountry({
      name: name.trim(),
      currency: currency.trim()
    });

    setName('');
    setCurrency('');

    navigation.navigate('Countries');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Countries</Text>

      <TextInput
        style={styles.input}
        placeholder="Country Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Currency"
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
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    paddingHorizontal: 15
  },
  heading: {
    color: 'white',
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 20
  },
  input: {
    height: 45,
    backgroundColor: 'white',
    marginBottom: 15,
    paddingHorizontal: 10,
    fontSize: 16,
    color: 'black'
  },
  button: {
    backgroundColor: '#666666',
    height: 45,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 16
  }
});
