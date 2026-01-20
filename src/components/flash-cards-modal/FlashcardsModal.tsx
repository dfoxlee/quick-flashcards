import { FaTimes } from "react-icons/fa";
import { useFlashcards } from "../../hooks/useFlashcards";
import FlashcardTable from "./components/FlashcardTable";
import styles from "./FlashcardsModal.module.css";

export default function FlashcardsModal({
   closeFlashcardsModal,
}: {
   closeFlashcardsModal: () => void;
}) {
   // hooks
   const { flashcards, updateFlashcards } = useFlashcards();

   const handleAddFlashcardClick = () => {
      const updatedFlashcards = [
         ...flashcards,
         {
            flashcardNumber: flashcards.length + 1,
            question: "",
            answer: "",
         },
      ];

      updateFlashcards(updatedFlashcards);
   };

   return (
      <div className={styles.container}>
         <button
            className={styles.backgroundBtn}
            onClick={closeFlashcardsModal}
         ></button>
         <div className={styles.wrapper}>
            <button className={`standardBtn`} onClick={closeFlashcardsModal}>
               <FaTimes />
            </button>
            <h2 className={styles.title}>Flashcards</h2>
            <button className={`filledBtn ${styles.addBtn}`} onClick={handleAddFlashcardClick}>
               Add Flashcard
            </button>
            <FlashcardTable />
         </div>
      </div>
   );
}
