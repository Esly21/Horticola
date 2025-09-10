import { getAuth, onAuthStateChanged, signInWithCustomToken, signInAnonymously } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

class User {
  constructor(data) {
    this.id = data.id;
    this.email = data.email;
    this.name = data.name;
    this.role = data.role;
  }

  static async getById(id) {
    const userDocRef = doc(db, "users", id);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
      return new User({ id: userDoc.id, ...userDoc.data() });
    }
    return null;
  }

  async save() {
    const userDocRef = doc(db, "users", this.id);
    await setDoc(userDocRef, {
      email: this.email,
      name: this.name,
      role: this.role,
    });
  }

  static async me() {
    return new Promise((resolve, reject) => {
      const auth = getAuth();
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          const userEntity = await User.getById(user.uid);
          if (userEntity) {
            resolve(userEntity);
          } else {
            // If user doesn't exist in Firestore, create a default one
            const defaultUser = new User({
              id: user.uid,
              email: user.email,
              name: user.displayName || user.email,
              role: "user",
            });
            await defaultUser.save();
            resolve(defaultUser);
          }
        } else {
          // If no user is logged in
          resolve(null);
        }
      }, reject);
    });
  }
}

export default User;
