import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useFlashcards } from "../../hooks/useFlashcards";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";

import styles from "./FlashCard.module.css";

export default function FlashCard() {
   // hooks
   const { flashcards } = useFlashcards();

   // states
   const [showQuestion, setShowQuestion] = useState(true);
   const [filteredFlashcards, setFilteredFlashcards] = useState(flashcards);
   const [selectedCategory, setSelectedCategory] = useState("");
   const [currentFlashcardIndex, setCurrentFlashcardIndex] = useState(0);

   // effects
   useEffect(() => {
      setFilteredFlashcards(flashcards);
      setCurrentFlashcardIndex(0);
   }, [flashcards]);
   useEffect(() => {
      setShowQuestion(true);
   }, [currentFlashcardIndex]);

   // memoized values
   const currentFlashcard = useMemo(() => {
      return flashcards.length > 0 ? flashcards[currentFlashcardIndex] : null;
   }, [flashcards, currentFlashcardIndex]);

   const categories = useMemo(() => {
      const uniqueCategories = new Set<string>();
      flashcards.forEach((f) => {
         if (f.category && f.category.trim().length > 0) {
            uniqueCategories.add(f.category.trim());
         }
      });
      return Array.from(uniqueCategories);
   }, [flashcards]);

   // handlers
   const toggleShowQuestion = () => {
      if (filteredFlashcards.length > 1 && !showQuestion) {
         let newIndex = Math.floor(Math.random() * filteredFlashcards.length);

         while (newIndex === currentFlashcardIndex) {
            newIndex = Math.floor(Math.random() * filteredFlashcards.length);
         }

         setCurrentFlashcardIndex(newIndex);
         return;
      }

      setShowQuestion((prev) => !prev);
   };

   const handleFlashcardChange = (e: ChangeEvent<HTMLSelectElement>) => {
      const newIndex = parseInt(e.target.value, 10);
      if (
         !isNaN(newIndex) &&
         newIndex >= 0 &&
         newIndex < filteredFlashcards.length
      ) {
         setCurrentFlashcardIndex(newIndex);
      }
   };

   const handleFilterChange = (e: ChangeEvent<HTMLSelectElement>) => {
      const selectedCategory = e.target.value;

      if (selectedCategory === "") {
         setFilteredFlashcards(flashcards);
      } else {
         const filtered = flashcards.filter(
            (f) => f.category === selectedCategory,
         );

         setFilteredFlashcards(filtered);
      }

      setSelectedCategory(selectedCategory);
   };

   const decrementFlashcardIndex = () => {
      setCurrentFlashcardIndex((prevIndex) =>
         prevIndex > 0 ? prevIndex - 1 : prevIndex,
      );
   };

   const incrementFlashcardIndex = () => {
      setCurrentFlashcardIndex((prevIndex) =>
         prevIndex < filteredFlashcards.length - 1 ? prevIndex + 1 : prevIndex,
      );
   };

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
            {filteredFlashcards.length > 0 ? (
               <select
                  className={styles.currentFlashcardSelector}
                  name="current-flashcard"
                  id="current-flashcard"
                  onChange={handleFlashcardChange}
                  value={currentFlashcardIndex}
               >
                  {filteredFlashcards.map((f, index) => (
                     <option
                        key={f.flashcardNumber}
                        value={index}
                        selected={index === currentFlashcardIndex}
                     >
                        {`Question ${index + 1}: ${f.question.trim().length > 20 ? f.question.trim().substring(0, 20) : f.question.trim()}${
                           f.question.trim().length > 20
                              ? "..."
                              : "Enter in flashcards..."
                        }`}
                     </option>
                  ))}
               </select>
            ) : (
               <span className={styles.noFlashcardsLabel}>No Flashcards</span>
            )}
            {categories.length > 0 && (
               <select
                  name="category"
                  id="category"
                  className={styles.categorySelector}
                  onChange={handleFilterChange}
                  value={selectedCategory}
               >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                     <option key={category} value={category}>
                        {category}
                     </option>
                  ))}
               </select>
            )}
            <button
               className={
                  currentFlashcardIndex === filteredFlashcards.length - 1
                     ? "standardBtn disabledBtn"
                     : "standardBtn"
               }
               disabled={
                  currentFlashcardIndex === filteredFlashcards.length - 1
               }
               onClick={incrementFlashcardIndex}
            >
               <FaChevronRight />
            </button>
         </nav>
         <p className={styles.clickFlashcardInstructions}>
            Click the flashcard to flip.
         </p>
         {currentFlashcard ? (
            <button className={styles.flashcard} onClick={toggleShowQuestion}>
               {showQuestion ? (
                  <>
                     <h5 className={styles.type}>Question</h5>
                     <h3 className={styles.questionValue}>
                        {currentFlashcard.question.trim().length > 0
                           ? currentFlashcard.question
                           : "Click Flashcards to enter a question"}
                     </h3>
                  </>
               ) : (
                  <>
                     <h5 className={styles.type}>Answer</h5>
                     <span className={styles.answerValue}>
                        {currentFlashcard.answer.trim().length > 0
                           ? currentFlashcard.answer
                           : "Click Flashcards to enter an answer"}
                     </span>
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
