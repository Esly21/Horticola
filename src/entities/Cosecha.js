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
  limit,
} from "firebase/firestore";

const collectionName = "cosecha";
const getCollection = () => collection(db, collectionName);

export class Cosecha {
  /**
   * Obtiene una lista de registros de cosecha desde la base de datos, opcionalmente filtrados por siembra.
   * @param {string|null} siembraId El ID de la siembra para filtrar.
   * @returns {Promise<Array<Object>>} Un array de objetos de cosecha.
   */
  static async list(siembraId = null) {
    let q = getCollection();
    if (siembraId) {
      q = query(q, where("id_siembra", "==", siembraId));
    }
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Obtiene los últimos registros de cosecha.
   * @param {number} limitCount El número de registros a devolver.
   * @returns {Promise<Array<Object>>} Un array de objetos de cosecha.
   */
  static async listLast(limitCount = 5) {
    const q = query(getCollection(), orderBy("fecha_cosecha", "desc"), limit(limitCount));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea un nuevo registro de cosecha en la base de datos.
   * @param {Object} data Los datos de la cosecha a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene un registro de cosecha por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto de la cosecha o null si no se encuentra.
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
   * Actualiza un registro de cosecha existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina un registro de cosecha de la base de datos.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Cosecha;
