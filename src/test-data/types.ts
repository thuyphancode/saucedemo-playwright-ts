export interface InvalidLoginCase {
  caseName: string;
  username: string;
  password: string;
  expectedError: string;
}

export interface CheckoutValidationCase {
  caseName: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  expectedError: string;
}