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

const collectionName = "siembra_nutrientes";
const getCollection = () => collection(db, collectionName);

export class SiembraNutriente {
  /**
   * Obtiene una lista de siembras_nutrientes, opcionalmente ordenada.
   * @param {string|null} sortField Campo por el cual ordenar.
   * @returns {Promise<Array<Object>>} Un array de objetos de siembra_nutriente.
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
   * Crea una nueva siembra_nutriente.
   * @param {Object} data Los datos de la siembra_nutriente a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una siembra_nutriente por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto de la siembra_nutriente o null si no se encuentra.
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
   * Actualiza una siembra_nutriente existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una siembra_nutriente.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default SiembraNutriente;
