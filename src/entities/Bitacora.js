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

const collectionName = "bitacoras";
const getCollection = () => collection(db, collectionName);

export class Bitacora {
  /**
   * Obtiene una lista de bitácoras desde la base de datos, opcionalmente filtradas por siembra.
   * @param {string|null} siembraId El ID de la siembra para filtrar.
   * @returns {Promise<Array<Object>>} Un array de objetos de bitácora.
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
   * Obtiene una lista de las últimas bitácoras de una siembra.
   * @param {string} siembraId El ID de la siembra.
   * @param {number} limitCount El número de bitácoras a devolver.
   * @returns {Promise<Array<Object>>} Un array de objetos de bitácora.
   */
  static async listLastBySiembra(siembraId, limitCount = 5) {
    const q = query(
      getCollection(),
      where("id_siembra", "==", siembraId),
      orderBy("fecha_seguimiento", "desc"),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }

  /**
   * Crea una nueva bitácora en la base de datos.
   * @param {Object} data Los datos de la bitácora a crear.
   * @returns {Promise<string>} El ID del documento creado.
   */
  static async create(data) {
    const docRef = await addDoc(getCollection(), data);
    return docRef.id;
  }

  /**
   * Obtiene una bitácora por su ID.
   * @param {string} id El ID del documento.
   * @returns {Promise<Object|null>} El objeto de la bitácora o null si no se encuentra.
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
   * Actualiza una bitácora existente.
   * @param {string} id El ID del documento a actualizar.
   * @param {Object} data Los nuevos datos.
   */
  static async update(id, data) {
    const docRef = doc(getCollection(), id);
    await updateDoc(docRef, data);
  }

  /**
   * Elimina una bitácora de la base de datos.
   * @param {string} id El ID del documento a eliminar.
   */
  static async delete(id) {
    const docRef = doc(getCollection(), id);
    await deleteDoc(docRef);
  }
}

export default Bitacora;
