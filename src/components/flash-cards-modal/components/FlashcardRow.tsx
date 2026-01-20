import type { ChangeEvent } from "react";
import { useFlashcards } from "../../../hooks/useFlashcards";
import type { FlashcardType } from "../../../types/flashcardTypes";
import styles from "./FlashcardRow.module.css";

export default function FlashcardRow({
   flashcard,
}: {
   flashcard: FlashcardType;
}) {
   // hooks
   const { flashcards, updateFlashcards } = useFlashcards();

   // handlers
   const handleQuestionChange = (e: ChangeEvent<HTMLInputElement>) => {
      const updatedFlashcard = {
         ...flashcard,
         question: e.target.value,
      };

      const updatedFlashcards = flashcards.map((f) =>
         f.flashcardNumber === flashcard.flashcardNumber ? updatedFlashcard : f,
      );

      updateFlashcards(updatedFlashcards);
   };

   const handleAnswerChange = (e: ChangeEvent<HTMLInputElement>) => {
      const updatedFlashcard = {
         ...flashcard,
         answer: e.target.value,
      };

      const updatedFlashcards = flashcards.map((f) =>
         f.flashcardNumber === flashcard.flashcardNumber ? updatedFlashcard : f,
      );

      updateFlashcards(updatedFlashcards);
   };

   return (
      <tr className={styles.row}>
         <td className={styles.tableData}>
            <input
               className={styles.input}
               type="text"
               value={flashcard.question}
               placeholder="Enter question..."
               onChange={handleQuestionChange}
            />
         </td>
         <td className={styles.tableData}>
            <input
               className={styles.input}
               type="text"
               value={flashcard.answer}
               placeholder="Enter answer..."
               onChange={handleAnswerChange}
            />
         </td>
      </tr>
   );
}
