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

const collectionName = "estado";
const getCollection = () => collection(db, collectionName);

export class Estado {
  /**
   * Obtiene una lista de estados, opcionalmente ordenada.
   * @param {string|null} sortField Campo por el cual ordenar.
   * @returns {Promise<Array<Object>>} Un array de objetos de estado.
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
   * Crea un nuevo estado.
   * @param {Object} data Los datos del estado a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene un estado por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto del estado o null si no se encuentra.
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
   * Actualiza un estado existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina un estado.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Estado;
