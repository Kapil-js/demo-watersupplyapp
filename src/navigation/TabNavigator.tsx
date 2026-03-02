
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/main/home/HomeScreen';
import MyOrdersScreen from '../screens/main/orders/MyOrdersScreen';
import ProfileScreen from '../screens/main/profile/ProfileScreen';
import NotificationsScreen from '../screens/main/notifications/NotificationsScreen';

const Tab = createBottomTabNavigator();

const HomeTabs = () => (
  <Tab.Navigator>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="MyOrders" component={MyOrdersScreen} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export default HomeTabs;
