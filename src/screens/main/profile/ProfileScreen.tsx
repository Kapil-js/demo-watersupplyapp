import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';

const ProfileScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <Image
          source={{ uri: 'https://via.placeholder.com/150' }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@example.com</Text>
        <Text style={styles.phone}>+1 234 567 890</Text>
      </View>
      <Button title="Edit Profile" onPress={() => {}} />
      <View style={styles.menu}>
        <Button title="Address Management" onPress={() => navigation.navigate('AddressManagement')} />
        <Button title="Payment Methods" onPress={() => navigation.navigate('PaymentMethods')} />
        <Button title="Settings" onPress={() => navigation.navigate('Settings')} />
        <Button title="Logout" onPress={() => {}} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 16,
    color: 'gray',
  },
  phone: {
    fontSize: 16,
    color: 'gray',
  },
  menu: {
    marginTop: 20,
    width: '100%',
  },
});

export default ProfileScreen;
