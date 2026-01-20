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
}

const FlashcardsContext = createContext<FlashcardsContextType | null>(null);

const FlashcardsProvider = ({ children }: { children: ReactNode }) => {
   const [flashcards, setFlashcards] = useState<FlashcardType[]>([
      {
         flashcardNumber: 1,
         category: "",
         question: "",
         answer: "",
      },
   ]);

   return (
      <FlashcardsContext.Provider
         value={{
            flashcards,
            setFlashcards,
         }}
      >
         {children}
      </FlashcardsContext.Provider>
   );
};

export { FlashcardsContext, FlashcardsProvider };
