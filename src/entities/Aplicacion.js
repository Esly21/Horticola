import { db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

const collectionName = "aplicacion";
const getCollection = () => collection(db, collectionName);

export class Aplicacion {
  /**
   * Obtiene una lista de aplicaciones desde la base de datos.
   * @returns {Promise<Array<Object>>} Un array de objetos de aplicación.
   */
  static async list() {
    const querySnapshot = await getDocs(getCollection());
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea una nueva aplicación en la base de datos.
   * @param {Object} data Los datos de la aplicación a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una aplicación por su ID.
   * @param {string} id El ID del documento de la aplicación.
   * @returns {Promise<Object|null>} El objeto de la aplicación o null si no se encuentra.
   */
  static async get(id) {
    const docRef = doc(getCollection(), id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  }

  /**
   * Actualiza una aplicación existente.
   * @param {string} id El ID del documento de la aplicación a actualizar.
   * @param {Object} data Los nuevos datos para la aplicación.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una aplicación de la base de datos.
   * @param {string} id El ID del documento de la aplicación a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Aplicacion;
