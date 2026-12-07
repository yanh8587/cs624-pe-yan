
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Currency({ currency }) {
  return (
    <View style={styles.container}>

      <Text style={styles.name}>
        {currency.name}
      </Text>

      <Text style={styles.info}>
        {currency.info}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#27AE60'
  },

  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#27AE60'
  },

  info: {
    fontSize: 16,
    color: '#555555',
    marginTop: 5
  }
});
