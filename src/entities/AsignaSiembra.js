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
} from "firebase/firestore";

const collectionName = "asignas_siembra";
const getCollection = () => collection(db, collectionName);

export class AsignaSiembra {
  /**
   * Obtiene una lista de asignaciones de siembra.
   * @returns {Promise<Array<Object>>} Un array de objetos de asignación.
   */
  static async list() {
    const querySnapshot = await getDocs(getCollection());
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Busca asignaciones de siembra por ID de siembra.
   * @param {string} siembraId El ID de la siembra.
   * @returns {Promise<Array<Object>>} Un array de objetos de asignación.
   */
  static async listBySiembra(siembraId) {
    const q = query(getCollection(), where("id_siembra", "==", siembraId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea una nueva asignación de siembra.
   * @param {Object} data Los datos de la asignación a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una asignación de siembra por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto de la asignación o null si no se encuentra.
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
   * Actualiza una asignación de siembra existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una asignación de siembra.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default AsignaSiembra;
