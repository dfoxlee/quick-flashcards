import { FaFileExport, FaFileImport, FaTimes } from "react-icons/fa";
import { useFlashcards } from "../../hooks/useFlashcards";
import FlashcardsGrid from "./components/FlashcardsGrid";

import styles from "./FlashcardsModal.module.css";

export default function FlashcardsModal({
   closeFlashcardsModal,
}: {
   closeFlashcardsModal: () => void;
}) {
   // hooks
   const { flashcards, updateFlashcards } = useFlashcards();

   // handlers
   const handleAddFlashcardClick = () => {
      const updatedFlashcards = [
         {
            flashcardNumber: flashcards.length + 1,
            question: "",
            answer: "",
            category: "",
         },
         ...flashcards,
      ];

      updateFlashcards(updatedFlashcards);
   };

   const handleExportClick = () => {
      const dataStr = JSON.stringify(flashcards, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "flashcards-export.quick-flashcards";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
   };

   const handleImportClick = () => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".quick-flashcards";
      input.onchange = (e: Event) => {
         const file = (e.target as HTMLInputElement).files?.[0];
         if (!file) return;

         if (!file.name.endsWith(".quick-flashcards")) {
            alert("Please select a valid .quick-flashcards file");
            return;
         }

         const reader = new FileReader();
         reader.onload = (event) => {
            try {
               const imported = JSON.parse(event.target?.result as string);
               if (Array.isArray(imported)) {
                  updateFlashcards(imported);
               } else {
                  alert("Invalid file format");
               }
            } catch (error) {
               console.error(error);

               alert("Error reading file. Please try again later.");
            }
         };
         reader.readAsText(file);
      };
      input.click();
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
            <div className={styles.btnsWrapper}>
               <button
                  className={`filledBtn`}
                  onClick={handleAddFlashcardClick}
               >
                  Add Flashcard
               </button>
               {flashcards.length > 0 &&
                  flashcards[0].category.trim().length > 0 &&
                  flashcards[0].question.trim().length > 0 && (
                     <button
                        className={`outlinedBtn ${styles.fileBtn}`}
                        onClick={handleExportClick}
                     >
                        <FaFileExport />
                        <span>Export</span>
                     </button>
                  )}
               <button
                  className={`outlinedBtn ${styles.fileBtn}`}
                  onClick={handleImportClick}
               >
                  <FaFileImport />
                  <span>Import</span>
               </button>
            </div>
            <FlashcardsGrid />
         </div>
      </div>
   );
}
