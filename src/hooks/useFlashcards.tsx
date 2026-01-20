import { useContext, useEffect } from "react";
import { FlashcardsContext } from "../contexts/flashcardsContext";
import type { FlashcardType } from "../types/flashcardTypes";

export const useFlashcards = () => {
   const context = useContext(FlashcardsContext);

   if (!context) {
      throw new Error("useFlashcards must be used within a FlashcardsProvider");
   }

   // effects
   useEffect(() => {
      const storedFlashcards = localStorage.getItem("flashcards");

      if (storedFlashcards) {
         context?.setFlashcards(JSON.parse(storedFlashcards));
      }
   }, []);

   const {
      flashcards,
      setFlashcards,
   } = context;

   const updateFlashcards = (updatedFlashcards: FlashcardType[]) => {
      localStorage.setItem("flashcards", JSON.stringify(updatedFlashcards));
      setFlashcards(updatedFlashcards);
   };

   return {
      flashcards,
      updateFlashcards,
   };
};
