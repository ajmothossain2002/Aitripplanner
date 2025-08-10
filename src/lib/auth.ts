import { account } from "../lib/appwrite";
import client from './appwrite';

// Request OTP
export async function sendOtp(phoneNumber: string) {
  return await account.client(
    phoneNumber,
    undefined // Pass custom expiration time if needed
  );
}

// Verify OTP
export async function verifyOtp(userId: string, secret: string) {
  return await account.updatePhoneSession(userId, secret);
}
