// Firestore database operations
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { db } from './firebase';

// Generic CRUD operations for Firestore

/**
 * Get all documents from a collection
 * @param {string} collectionName - Name of the collection
 * @param {object} queryOptions - Optional query parameters
 * @returns {Promise<Array>} Array of documents
 */
export const getAllDocuments = async (collectionName, queryOptions = {}) => {
  try {
    let q = collection(db, collectionName);
    
    // Apply query filters if provided
    if (queryOptions.where) {
      q = query(q, where(queryOptions.where.field, queryOptions.where.operator, queryOptions.where.value));
    }
    
    if (queryOptions.orderBy) {
      q = query(q, orderBy(queryOptions.orderBy.field, queryOptions.orderBy.direction || 'asc'));
    }
    
    if (queryOptions.limit) {
      q = query(q, limit(queryOptions.limit));
    }
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error(`Error getting documents from ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Get a single document by ID
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - Document ID
 * @returns {Promise<Object|null>} Document data or null if not found
 */
export const getDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      return null;
    }
  } catch (error) {
    console.error(`Error getting document ${docId} from ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Add a new document to a collection
 * @param {string} collectionName - Name of the collection
 * @param {object} data - Document data
 * @returns {Promise<string>} Document ID of the created document
 */
export const addDocument = async (collectionName, data) => {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error(`Error adding document to ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Update a document in a collection
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - Document ID
 * @param {object} data - Updated data
 * @returns {Promise<void>}
 */
export const updateDocument = async (collectionName, docId, data) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: new Date()
    });
  } catch (error) {
    console.error(`Error updating document ${docId} in ${collectionName}:`, error);
    throw error;
  }
};

/**
 * Delete a document from a collection
 * @param {string} collectionName - Name of the collection
 * @param {string} docId - Document ID
 * @returns {Promise<void>}
 */
export const deleteDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error(`Error deleting document ${docId} from ${collectionName}:`, error);
    throw error;
  }
};

// Collection-specific functions for type safety and consistency

export const houseCouncilOperations = {
  getAll: () => getAllDocuments('houseCouncil'),
  get: (id) => getDocument('houseCouncil', id),
  add: (data) => addDocument('houseCouncil', data),
  update: (id, data) => updateDocument('houseCouncil', id, data),
  delete: (id) => deleteDocument('houseCouncil', id)
};

export const teamsOperations = {
  getAll: () => getAllDocuments('teams'),
  get: (id) => getDocument('teams', id),
  add: (data) => addDocument('teams', data),
  update: (id, data) => updateDocument('teams', id, data),
  delete: (id) => deleteDocument('teams', id)
};

export const clubsOperations = {
  getAll: () => getAllDocuments('clubs'),
  getActive: () => getAllDocuments('clubs', { where: { field: 'isActive', operator: '==', value: true } }),
  get: (id) => getDocument('clubs', id),
  add: (data) => addDocument('clubs', data),
  update: (id, data) => updateDocument('clubs', id, data),
  delete: (id) => deleteDocument('clubs', id)
};

export const eventsOperations = {
  getAll: () => getAllDocuments('events'),
  getPastEvents: () => getAllDocuments('events', { 
    where: { field: 'type', operator: '==', value: 'past' },
    orderBy: { field: 'date', direction: 'desc' }
  }),
  getUpcomingEvents: () => getAllDocuments('events', { 
    where: { field: 'type', operator: '==', value: 'upcoming' },
    orderBy: { field: 'date', direction: 'asc' }
  }),
  getFeaturedEvents: () => getAllDocuments('events', { 
    where: { field: 'featured', operator: '==', value: true },
    limit: 6
  }),
  get: (id) => getDocument('events', id),
  add: (data) => addDocument('events', data),
  update: (id, data) => updateDocument('events', id, data),
  delete: (id) => deleteDocument('events', id)
};

export const resourcesOperations = {
  getAll: () => getAllDocuments('resources'),
  getByCategory: (category) => getAllDocuments('resources', { 
    where: { field: 'category', operator: '==', value: category } 
  }),
  getByType: (type) => getAllDocuments('resources', { 
    where: { field: 'type', operator: '==', value: type } 
  }),
  get: (id) => getDocument('resources', id),
  add: (data) => addDocument('resources', data),
  update: (id, data) => updateDocument('resources', id, data),
  delete: (id) => deleteDocument('resources', id)
};

export const applicationsOperations = {
  getAll: () => getAllDocuments('applications'),
  getPending: () => getAllDocuments('applications', { 
    where: { field: 'status', operator: '==', value: 'pending' } 
  }),
  get: (id) => getDocument('applications', id),
  add: (data) => addDocument('applications', data),
  update: (id, data) => updateDocument('applications', id, data),
  delete: (id) => deleteDocument('applications', id)
};

export const contentOperations = {
  getAll: () => getAllDocuments('content'),
  getByType: (type) => getDocument('content', type),
  update: (type, data) => updateDocument('content', type, data)
};