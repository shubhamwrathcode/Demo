import React from 'react';
import { View, Text, Button } from 'react-native';

const Demo = ({ navigation }) => {
  const handleLogin = () => {
    // Handle login logic here
    console.log('Login button pressed');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Welcome to the Demo Screen</Text>
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};

export default Demo;    