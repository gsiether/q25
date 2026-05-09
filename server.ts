import { deliveryNotification } from './delivr';
import { Customer, DeliveryEvent } from './interface';

describe('deliveryNotification', () => {
  // TODO: define your base objects here
  const baseCustomer: Customer = {
    customerId: 'cust_001',
    notificationPreference: 'all',
    blacklistedSenders: [],
    premiumMember: false,
  };

  const baseEvent: DeliveryEvent = {
    senderId: 'sender_abc',
    eventType: 'delivered',
    urgent: false,
    message: 'Your package has arrived!',
  };

  // TODO: write your tests here for 100% coverage
  test.todo('preference is none returns false');
  test.todo('sender is blacklisted returns false');
  test.todo('urgent_only and event is not urgent returns false');
  test.todo('premium member with dispatched event returns true');
  test.todo('premium member with out_for_delivery event returns true');
  test.todo('delivered event returns true');
  test.todo('failed event returns true');
  test.todo('non-premium member with dispatched event returns false');
});
