
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function Countries({
  navigation,
  countries = []
}) {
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
          keyExtractor={(item) => item.id.toString()}

          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.countryItem}
              onPress={() =>
                navigation.navigate('Country', {
                  countryId: item.id
                })
              }
            >
              <View style={styles.countryContent}>

                <Text style={styles.countryName}>
                  {item.name}
                </Text>

                <Text style={styles.currency}>
                  {item.currency}
                </Text>

              </View>

              <Text style={styles.arrow}>
                {'>'}
              </Text>

            </TouchableOpacity>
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
    justifyContent: 'center',
    alignItems: 'center'
  },

  emptyText: {
    fontSize: 18,
    color: '#777777'
  },

  countryItem: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginHorizontal: 15,
    marginTop: 12,
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#2874A6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  countryContent: {
    flex: 1
  },

  countryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2874A6'
  },

  currency: {
    fontSize: 18,
    color: '#666666',
    marginTop: 5
  },

  arrow: {
    fontSize: 24,
    color: '#999999'
  }
});
