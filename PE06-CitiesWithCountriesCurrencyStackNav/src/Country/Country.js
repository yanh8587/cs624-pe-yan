
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert
} from 'react-native';

import Currency from '../Currency/Currency';

export default function Country({
  route,
  countries,
  addCurrency
}) {
  const { countryId } = route.params;

  const [name, setName] = useState('');
  const [info, setInfo] = useState('');

  const country = countries.find(
    (item) => item.id === countryId
  );

  if (!country) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Country not found!</Text>
      </View>
    );
  }

  const submit = () => {
    if (!name.trim() || !info.trim()) {
      Alert.alert(
        'Error',
        'Please enter currency name and information.'
      );
      return;
    }

    addCurrency(countryId, {
      name: name.trim(),
      info: info.trim()
    });

    setName('');
    setInfo('');
  };

  return (
    <View style={styles.container}>

      <View style={styles.countryHeader}>

        <Text style={styles.countryName}>
          {country.name}
        </Text>

        <Text style={styles.countryCurrency}>
          {country.currency}
        </Text>

      </View>

      <Text style={styles.sectionTitle}>
        Currencies
      </Text>

      <FlatList
        style={styles.list}
        data={country.currencies}
        keyExtractor={(item) => item.id.toString()}
        keyboardShouldPersistTaps="handled"

        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No saved currencies!
          </Text>
        }

        renderItem={({ item }) => (
          <Currency currency={item} />
        )}
      />

      <View style={styles.form}>

        <TextInput
          style={styles.input}
          placeholder="Currency Name"
          placeholderTextColor="#777"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Currency Information"
          placeholderTextColor="#777"
          value={info}
          onChangeText={setInfo}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={submit}
        >
          <Text style={styles.buttonText}>
            Add Currency
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0'
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  countryHeader: {
    backgroundColor: '#2874A6',
    padding: 25
  },

  countryName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },

  countryCurrency: {
    fontSize: 20,
    color: '#FFFFFF',
    marginTop: 5
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
    padding: 15
  },

  list: {
    flex: 1
  },

  emptyText: {
    fontSize: 17,
    textAlign: 'center',
    color: '#777777',
    marginTop: 30
  },

  form: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD'
  },

  input: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 17,
    marginBottom: 10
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
