import { useFlashcards } from "../../../hooks/useFlashcards";
import FlashcardRow from "./FlashcardRow";

import styles from "./FlashcardTable.module.css";

export default function FlashcardTable() {
   // hooks
   const { flashcards } = useFlashcards();

   return (
      <table className={styles.container}>
         <thead>
            <tr>
               <th className={styles.tableHeader}>Question</th>
               <th className={styles.tableHeader}>Answer</th>
            </tr>
         </thead>
         <tbody>
            {flashcards.map((f) => (
               <FlashcardRow flashcard={f} key={f.flashcardNumber} />
            ))}
         </tbody>
      </table>
   );
}
