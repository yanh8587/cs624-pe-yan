
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet
} from 'react-native';

export default function Countries({ countries = [] }) {
  return (
    <View style={styles.container}>
      {countries.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No saved countries!
          </Text>
        </View>
      ) : (
        <FlatList
          data={countries}
          keyExtractor={(item, index) =>
            index.toString()
          }
          renderItem={({ item }) => (
            <View style={styles.countryItem}>
              <Text style={styles.countryName}>
                {item.name}
              </Text>

              <Text style={styles.currency}>
                {item.currency}
              </Text>
            </View>
          )}
        />
      )}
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
    justifyContent: 'center'
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#1976D2',
    paddingBottom: 10
  },
  countryItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1976D2'
  },
  countryName: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  currency: {
    fontSize: 16,
    color: '#666666',
    marginTop: 5
  }
});
