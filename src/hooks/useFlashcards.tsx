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
      currentFlashcardIndex,
      setCurrentFlashcardIndex,
   } = context;

   const updateFlashcards = (updatedFlashcards: FlashcardType[]) => {
      localStorage.setItem("flashcards", JSON.stringify(updatedFlashcards));
      setFlashcards(updatedFlashcards);
   };

   const incrementFlashcardIndex = () => {
      setCurrentFlashcardIndex((prevIndex) =>
         prevIndex < flashcards.length - 1 ? prevIndex + 1 : prevIndex,
      );
   };

   const decrementFlashcardIndex = () => {
      setCurrentFlashcardIndex((prevIndex) =>
         prevIndex > 0 ? prevIndex - 1 : prevIndex,
      );
   };

   return {
      flashcards,
      updateFlashcards,
      currentFlashcardIndex,
      incrementFlashcardIndex,
      decrementFlashcardIndex,
   };
};
