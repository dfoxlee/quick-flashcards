import {
   createContext,
   useState,
   type Dispatch,
   type ReactNode,
   type SetStateAction,
} from "react";
import type { FlashcardType } from "../types/flashcardTypes";

interface FlashcardsContextType {
   flashcards: FlashcardType[];
   setFlashcards: Dispatch<SetStateAction<FlashcardType[]>>;
   currentFlashcardIndex: number;
   setCurrentFlashcardIndex: Dispatch<SetStateAction<number>>;
}

const FlashcardsContext = createContext<FlashcardsContextType | null>(null);

const FlashcardsProvider = ({ children }: { children: ReactNode }) => {
   const [flashcards, setFlashcards] = useState<FlashcardType[]>([]);
   const [currentFlashcardIndex, setCurrentFlashcardIndex] =
      useState<number>(0);

   return (
      <FlashcardsContext.Provider
         value={{
            flashcards,
            setFlashcards,
            currentFlashcardIndex,
            setCurrentFlashcardIndex,
         }}
      >
         {children}
      </FlashcardsContext.Provider>
   );
};

export { FlashcardsContext, FlashcardsProvider };
