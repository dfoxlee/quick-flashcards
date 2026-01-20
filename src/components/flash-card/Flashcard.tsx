import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useFlashcards } from "../../hooks/useFlashcards";
import { useMemo, useState } from "react";

import styles from "./FlashCard.module.css";

export default function FlashCard() {
   // states
   const [showQuestion, setShowQuestion] = useState(true);

   // hooks
   const {
      flashcards,
      currentFlashcardIndex,
      incrementFlashcardIndex,
      decrementFlashcardIndex,
   } = useFlashcards();

   // handlers
   const toggleShowQuestion = () => {
      setShowQuestion((prev) => !prev);
   };

   // memoized values
   const currentFlashcard = useMemo(() => {
      return flashcards.length > 0 ? flashcards[currentFlashcardIndex] : null;
   }, [flashcards, currentFlashcardIndex]);

   return (
      <div className={styles.container}>
         <nav className={styles.navWrapper}>
            <button
               className={
                  currentFlashcardIndex === 0
                     ? "standardBtn disabledBtn"
                     : "standardBtn"
               }
               disabled={currentFlashcardIndex === 0}
               onClick={decrementFlashcardIndex}
            >
               <FaChevronLeft />
            </button>
            <h3
               className={styles.navTitle}
            >{`Question: ${currentFlashcardIndex + 1} / ${flashcards.length}`}</h3>
            <button
               className={
                  currentFlashcardIndex === flashcards.length - 1
                     ? "standardBtn disabledBtn"
                     : "standardBtn"
               }
               disabled={currentFlashcardIndex === flashcards.length - 1}
               onClick={incrementFlashcardIndex}
            >
               <FaChevronRight />
            </button>
         </nav>
         <p className={styles.clickFlashcardInstructions}>Click the flashcard to flip.</p>
         {currentFlashcard ? (
            <button className={styles.flashcard} onClick={toggleShowQuestion}>
               {showQuestion ? (
                  <>
                     <h5 className={styles.type}>Question</h5>
                     <h3 className={styles.value}>
                        {currentFlashcard.question}
                     </h3>
                  </>
               ) : (
                  <>
                     <h5 className={styles.type}>Answer</h5>
                     <h3 className={styles.value}>{currentFlashcard.answer}</h3>
                  </>
               )}
            </button>
         ) : (
            <p className={styles.noFlashcardsMessage}>
               No flashcards available. Please add some flashcards to get
               started.
            </p>
         )}
      </div>
   );
}
