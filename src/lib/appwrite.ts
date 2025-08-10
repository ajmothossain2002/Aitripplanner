import { Client, Account } from "appwrite";

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1") // Your Appwrite endpoint
    .setProject("YOUR_PROJECT_ID"); // Your Appwrite project ID

export const account = new Account(client);
export default client;
