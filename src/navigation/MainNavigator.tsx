
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import HomeTabs from './TabNavigator';
import ServiceCategoryScreen from '../screens/main/components/ServiceCategoryScreen';
import ProductDetailScreen from '../screens/main/components/ProductDetailScreen';
import CartScreen from '../screens/main/cart/CartScreen';
import CheckoutScreen from '../screens/main/checkout/CheckoutScreen';
import OrderTrackingScreen from '../screens/main/orders/OrderTrackingScreen';
import AddressManagementScreen from '../screens/main/profile/AddressManagementScreen';
import PaymentMethodsScreen from '../screens/main/profile/PaymentMethodsScreen';
import SubscriptionPlansScreen from '../screens/main/components/SubscriptionPlansScreen';
import ReferAndEarnScreen from '../screens/main/components/ReferAndEarnScreen';
import SupportScreen from '../screens/main/components/SupportScreen';
import SettingsScreen from '../screens/main/profile/SettingsScreen';

const MainStack = createStackNavigator();

const MainNavigator = () => (
  <MainStack.Navigator initialRouteName="HomeTabs">
    <MainStack.Screen name="HomeTabs" component={HomeTabs} options={{ headerShown: false }} />
    <MainStack.Screen name="ServiceCategory" component={ServiceCategoryScreen} />
    <MainStack.Screen name="ProductDetail" component={ProductDetailScreen} />
    <MainStack.Screen name="Cart" component={CartScreen} />
    <MainStack.Screen name="Checkout" component={CheckoutScreen} />
    <MainStack.Screen name="OrderTracking" component={OrderTrackingScreen} />
    <MainStack.Screen name="AddressManagement" component={AddressManagementScreen} />
    <MainStack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
    <MainStack.Screen name="SubscriptionPlans" component={SubscriptionPlansScreen} />
    <MainStack.Screen name="ReferAndEarn" component={ReferAndEarnScreen} />
    <MainStack.Screen name="Support" component={SupportScreen} />
    <MainStack.Screen name="Settings" component={SettingsScreen} />
  </MainStack.Navigator>
);

export default MainNavigator;
