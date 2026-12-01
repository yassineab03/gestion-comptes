/** @typedef {keyof typeof import("./types").TypeCompte} TypeCompte */
/** @typedef {keyof typeof import("./types").TypeTransaction} TypeTransaction */

/**
 * @typedef {Object} Compte
 * @property {string|null} id
 * @property {number|null} solde
 * @property {TypeCompte|null} type
 * @property {string|null} [dateCreation]
 */

/**
 * @typedef {Object} Transaction
 * @property {string} id
 * @property {TypeTransaction} type
 * @property {number} montant
 * @property {string} date
 * @property {Compte} compte
 */

/**
 * @typedef {Object} SoldeStats
 * @property {number|null} count
 * @property {number|null} sum
 * @property {number|null} average
 */

/**
 * @typedef {Object} TransactionStats
 * @property {number} count
 * @property {number} sumDepots
 * @property {number} sumRetraits
 */

/**
 * @typedef {Object} CompteRequest
 * @property {number|null} [solde]
 * @property {string|null} [dateCreation]
 * @property {TypeCompte|null} [type]
 */

/**
 * @typedef {Object} TransactionRequest
 * @property {string} compteId
 * @property {number} montant
 * @property {string} date
 * @property {TypeTransaction} type
 */

export {};
