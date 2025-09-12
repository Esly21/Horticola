import { db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit
} from "firebase/firestore";

const collectionName = "alertas";
const getCollection = () => collection(db, collectionName);

export class Alerta {
  /**
   * Obtiene una lista de alertas desde la base de datos.
   * @param {string} orderByField Campo para ordenar los resultados.
   * @param {number} limitCount Número máximo de resultados a devolver.
   * @returns {Promise<Array<Object>>} Un array de objetos de alerta.
   */
  static async list(orderByField = "fecha", limitCount = 5) {
    const q = query(getCollection(), orderBy(orderByField, "desc"), limit(limitCount));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea una nueva alerta en la base de datos.
   * @param {Object} data Los datos de la alerta a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una alerta por su ID.
   * @param {string} id El ID del documento de la alerta.
   * @returns {Promise<Object|null>} El objeto de la alerta o null si no se encuentra.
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
   * Actualiza una alerta existente.
   * @param {string} id El ID del documento de la alerta a actualizar.
   * @param {Object} data Los nuevos datos para la alerta.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una alerta de la base de datos.
   * @param {string} id El ID del documento de la alerta a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Alerta;
