export type RootStackParamList = {
  MainTabs: undefined;
  AddSubscription: undefined;
  SubscriptionDetails: { subscriptionId: string };
  EditSubscription: { subscriptionId: string };
  Settings: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Subscriptions: undefined;
  Insights: undefined;
  Budget: undefined;
};
