import { Client, Account, ID } from 'appwrite';
import envvar from '../environmentvar/envvar';

export class Auth {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(envvar.appwriteurl)
      .setProject(envvar.projectid)

    this.account = new Account(this.client);
  }

  async SignUp({ email, password, name }) {
    try {
      const userAccount = await this.account.create(ID.unique(), email, password, name);
      return userAccount;
    } catch (error) {
      if (error.code === 409) {
        throw new Error("User Already Exits Go To Login")
      }
      if (error.code === 429) {
        throw new Error("Too many attempts. Please wait and try again.");
      }
      if (error.code === 400) {
        throw new Error("Invalid email or weak password (must be 8+ characters).");
      }
      throw new Error("Account Not Created: " + error.message);
    }
  }


  async login({ email, password }) {
    try {
      const session = await this.account.createEmailPasswordSession(email.trim(), password);
      console.log("Session created:", session);
 
      return session
    } catch (error) {
      if (error.code === 429) {
        throw new Error("Too many attempts. Please wait a few seconds and try again.");
      }
      if (error.code === 401) {
        throw new Error("Unauthorized Person");
      }
    }
  }

  async getCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.log("Appwrite serive :: getCurrentUser :: error", error);

    }
  }

  async logOut() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      throw new Error("Logout Failed: " + error.message);
    }
  }
}

const AuthService = new Auth();

export default AuthService;
