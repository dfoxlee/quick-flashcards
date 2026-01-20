import { FaTrash } from "react-icons/fa";
import { useFlashcards } from "../../../hooks/useFlashcards";
import React, { type ChangeEvent } from "react";

import styles from "./FlashcardsGrid.module.css";

export default function FlashcardsGrid() {
   // hooks
   const { flashcards, updateFlashcards } = useFlashcards();

   // handlers
   const handleDeleteClick = (flashcardNumber: number) => {
      if (flashcards.length <= 1)
         return updateFlashcards([
            {
               flashcardNumber: 1,
               category: "",
               question: "",
               answer: "",
            },
         ]);

      const updatedFlashcards = flashcards
         .filter((f) => f.flashcardNumber !== flashcardNumber)
         .map((f, index) => ({
            ...f,
            flashcardNumber: index + 1,
         }));

      updateFlashcards(updatedFlashcards);
   };

   const handleQuestionChange = (
      e: ChangeEvent<HTMLInputElement>,
      flashcardNumber: number,
   ) => {
      const updatedFlashcards = flashcards.map((f) =>
         f.flashcardNumber === flashcardNumber
            ? { ...f, question: e.target.value }
            : f,
      );

      updateFlashcards(updatedFlashcards);
   };

   const handleAnswerChange = (
      e: ChangeEvent<HTMLTextAreaElement>,
      flashcardNumber: number,
   ) => {
      const updatedFlashcards = flashcards.map((f) =>
         f.flashcardNumber === flashcardNumber
            ? { ...f, answer: e.target.value }
            : f,
      );

      updateFlashcards(updatedFlashcards);
   };

   const handleCategoryChange = (
      e: ChangeEvent<HTMLInputElement>,
      flashcardNumber: number,
   ) => {
      const updatedFlashcards = flashcards.map((f) =>
         f.flashcardNumber === flashcardNumber
            ? { ...f, category: e.target.value }
            : f,
      );

      updateFlashcards(updatedFlashcards);
   };

   return (
      <div className={styles.container}>
         <h3 className={styles.gridTitle}>Category</h3>
         <h3 className={styles.gridTitle}>Question</h3>
         <h3 className={styles.gridTitle}>Answer</h3>
         <h3 className={styles.gridTitle}>Options</h3>
         {flashcards.map((f) => (
            <React.Fragment key={f.flashcardNumber}>
               <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter a category..."
                  value={f.category}
                  onChange={(e) => handleCategoryChange(e, f.flashcardNumber)}
               />
               <input
                  className={styles.input}
                  type="text"
                  value={f.question}
                  placeholder="Enter question..."
                  onChange={(e) => handleQuestionChange(e, f.flashcardNumber)}
               />
               <textarea
                  className={styles.input}
                  name="answer"
                  id="answer"
                  value={f.answer}
                  placeholder="Enter answer..."
                  onChange={(e) => handleAnswerChange(e, f.flashcardNumber)}
               ></textarea>
               <button
                  className={`errorBtn`}
                  onClick={() => handleDeleteClick(f.flashcardNumber)}
               >
                  <FaTrash className={styles.trashIcon} />
               </button>
            </React.Fragment>
         ))}
      </div>
   );
}
