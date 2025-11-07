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
  where,
  orderBy,
  limit
} from "firebase/firestore";

const collectionName = "variables_ambientales";
const getCollection = () => collection(db, collectionName);

export class VariableAmbiental {
  /**
   * Obtiene una lista de variables ambientales, opcionalmente ordenada y limitada.
   * @param {string|null} sortField Campo por el cual ordenar.
   * @param {number|null} limitCount Número de documentos a limitar.
   * @returns {Promise<Array<Object>>} Un array de objetos de variable ambiental.
   */
  static async list(sortField = null, limitCount = null) {
    let q = getCollection();
    if (sortField) {
      q = query(q, orderBy(sortField));
    }
    if (limitCount) {
      q = query(q, limit(limitCount));
    }
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Obtiene una lista de variables ambientales por ID de siembra.
   * @param {string} siembraId El ID de la siembra.
   * @returns {Promise<Array<Object>>} Un array de objetos de variable ambiental.
   */
  static async listBySiembra(siembraId) {
    const q = query(getCollection(), where("id_siembra", "==", siembraId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea una nueva variable ambiental.
   * @param {Object} data Los datos de la variable ambiental a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una variable ambiental por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto de la variable ambiental o null si no se encuentra.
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
   * Actualiza una variable ambiental existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una variable ambiental.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default VariableAmbiental;
