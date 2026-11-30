import { COUNTRIES } from "../data/locations";
import { PAYMENT_METHODS, SHIPPING_METHODS } from "../data/checkoutMethods";
import type {
  CountryOption,
  PaymentMethod,
  ShippingMethod,
} from "../types/product";

export async function fetchShippingAndPaymentOptions(): Promise<{
  countries: CountryOption[];
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethod[];
}> {
  // Backend replacement: fetch from your shipping/payment config endpoints
  return {
    countries: COUNTRIES,
    shippingMethods: SHIPPING_METHODS,
    paymentMethods: PAYMENT_METHODS,
  };
}
