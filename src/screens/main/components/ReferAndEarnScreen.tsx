import React from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';

const ReferAndEarnScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Refer a Friend</Text>
      <Text style={styles.subtitle}>Share your referral code and earn rewards!</Text>
      <TextInput
        style={styles.input}
        value="YOUR_REFERRAL_CODE"
        editable={false}
      />
      <Button title="Share Code" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: '100%',
    marginBottom: 20,
    textAlign: 'center',
  },
});

export default ReferAndEarnScreen;
