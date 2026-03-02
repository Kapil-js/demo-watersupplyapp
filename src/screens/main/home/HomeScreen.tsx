
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const HomeScreen = ({ navigation }: any) => {
  const services = [
    { id: '1', title: 'Water Bottle Supply', icon: '💧' },
    { id: '2', title: 'Bulk Water Supply', icon: '🚛' },
    { id: '3', title: 'Event Supply', icon: '🎉' },
    { id: '4', title: 'Water Tank Supply', icon: '🛢️' },
    { id: '5', title: 'Office Supply', icon: '🏢' },
    { id: '6', title: 'Branding Water Bottles', icon: '🏷️' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.location}>Location</Text>
        <Text style={styles.notification}>🔔</Text>
      </View>
      <View style={styles.banner}>
        <Text>Banner Slider</Text>
      </View>
      <FlatList
        data={services}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.serviceContainer}>
            <Text style={styles.serviceIcon}>{item.icon}</Text>
            <Text style={styles.serviceTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
  },
  location: {
    fontSize: 18,
  },
  notification: {
    fontSize: 24,
  },
  banner: {
    height: 150,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    margin: 5,
  },
  serviceIcon: {
    fontSize: 48,
  },
  serviceTitle: {
    marginTop: 10,
  },
});

export default HomeScreen;
