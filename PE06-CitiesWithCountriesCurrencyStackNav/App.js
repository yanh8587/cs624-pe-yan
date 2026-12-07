
import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text } from 'react-native';

import Cities from './src/Cities/Cities';
import AddCity from './src/AddCity/AddCity';

import Countries from './src/Countries/Countries';
import AddCountry from './src/AddCountry/AddCountry';
import Country from './src/Country/Country';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function CitiesStackScreen({ cities }) {
  function CityPlaceholder() {
    return (
      <View>
        <Text>City Details Placeholder</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator>
      <Stack.Screen name="Cities">
        {(props) => (
          <Cities {...props} cities={cities} />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="City"
        component={CityPlaceholder}
      />
    </Stack.Navigator>
  );
}

function CountriesStackScreen({ countries, addCurrency }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Countries">
        {(props) => (
          <Countries
            {...props}
            countries={countries}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Country">
        {(props) => (
          <Country
            {...props}
            countries={countries}
            addCurrency={addCurrency}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);

  const addCity = (city) => {
    setCities((prevCities) => [
      ...prevCities,
      city
    ]);
  };

  const addCountry = (country) => {
    setCountries((prevCountries) => [
      ...prevCountries,
      {
        ...country,
        id: country.id || Date.now().toString(),
        currencies: []
      }
    ]);
  };

  const addCurrency = (countryId, currency) => {
    setCountries((prevCountries) =>
      prevCountries.map((country) =>
        country.id === countryId
          ? {
              ...country,
              currencies: [
                ...country.currencies,
                {
                  ...currency,
                  id: Date.now().toString()
                }
              ]
            }
          : country
      )
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator initialRouteName="CountriesNav">

        <Tab.Screen
          name="CitiesNav"
          options={{
            headerShown: false,
            tabBarLabel: 'Cities'
          }}
        >
          {(props) => (
            <CitiesStackScreen
              {...props}
              cities={cities}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCity">
          {(props) => (
            <AddCity
              {...props}
              addCity={addCity}
            />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="CountriesNav"
          options={{
            headerShown: false,
            tabBarLabel: 'Countries'
          }}
        >
          {(props) => (
            <CountriesStackScreen
              {...props}
              countries={countries}
              addCurrency={addCurrency}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="AddCountry">
          {(props) => (
            <AddCountry
              {...props}
              addCountry={addCountry}
            />
          )}
        </Tab.Screen>

      </Tab.Navigator>
    </NavigationContainer>
  );
}
