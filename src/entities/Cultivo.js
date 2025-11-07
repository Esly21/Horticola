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
} from "firebase/firestore";

const collectionName = "cultivos";
const getCollection = () => collection(db, collectionName);

export class Cultivo {
  /**
   * Obtiene una lista de cultivos, opcionalmente ordenada.
   * @param {string|null} sortField Campo por el cual ordenar.
   * @returns {Promise<Array<Object>>} Un array de objetos de cultivo.
   */
  static async list(sortField = null) {
    let q = getCollection();
    if (sortField) {
      q = query(q, orderBy(sortField));
    }
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Obtiene una lista de cultivos por tipo de cultivo.
   * @param {string} tipoCultivoId El ID del tipo de cultivo.
   * @returns {Promise<Array<Object>>} Un array de objetos de cultivo.
   */
  static async listByTipo(tipoCultivoId) {
    const q = query(getCollection(), where("id_tipo_cultivo", "==", tipoCultivoId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea un nuevo cultivo.
   * @param {Object} data Los datos del cultivo a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene un cultivo por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto del cultivo o null si no se encuentra.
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
   * Actualiza un cultivo existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina un cultivo.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Cultivo;
