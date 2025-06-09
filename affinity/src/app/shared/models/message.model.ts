// // src/app/shared/models/message.model.ts

// // import { firestore } from 'firebase/app';

// /**
//  * Represents a chat message preview in the message list.
//  * Later can be extended to full chat thread items.
//  */
// export interface Message {
//   /**
//    * Firestore document ID (optional until persisted)
//    */
//   id?: string;

//   /**
//    * Display name of the user or contact
//    */
//   name: string;

//   /**
//    * URL or path to the user's avatar image
//    */
//   image: string;

//   /**
//    * A short snippet or preview of the last message
//    */
//   preview: string;

//   /**
//    * Human-readable time string (e.g. "23 min", "1 hour")
//    * In a real app you might generate this from `timestamp`.
//    */
//   time: string;

//   /**
//    * Count of unread messages, or null if none
//    */
//   unread: number | null;

//   /**
//    * Firestore timestamp for sorting and formatting
//    */
//   timestamp?:Timestamp;

//   /**
//    * ID of the sender (useful when sending/receiving real messages)
//    */
//   fromUid?: string;

//   /**
//    * ID of the recipient (for one-to-one chat)
//    */
//   toUid?: string;
// }
