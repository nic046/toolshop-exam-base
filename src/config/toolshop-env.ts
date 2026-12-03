export const apiUrl = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';

export function getCustomerCredentials() {
  const email = process.env.CUSTOMER_EMAIL;
  const password = process.env.CUSTOMER_PASSWORD;

  if (!email || !password) {
    throw new Error('Set CUSTOMER_EMAIL and CUSTOMER_PASSWORD in .env before running TC02.');
  }

  return { email, password };
}
