Input

The application allows users to enter city names, country names, and currencies. Users can also select a country and enter additional currency names and information. The currency information describes whether a currency is used in the selected country.

Process

The application uses React Native and React Navigation to implement bottom tab navigation and stack navigation. The App component uses the useState hook to manage cities and countries. Each country contains a currencies array. When a user adds a currency, the application updates the selected country by its unique ID. The Countries screen passes the country ID to the Country screen through navigation parameters.

Output

The application displays saved cities and countries. Users can select a country to view its details and add multiple currencies. Each currency is displayed using a separate Currency component. Custom styles improve the appearance of the country list, country details, and currency information.