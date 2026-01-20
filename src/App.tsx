import { useState } from "react";
import Header from "./components/header/Header";
import FlashcardsModal from "./components/flash-cards-modal/FlashcardsModal";
import FlashCard from "./components/flash-card/Flashcard";

export default function App() {
   // states
   const [isFlashcardsModalOpen, setIsFlashcardsModalOpen] = useState(false);

   // handlers
   const openFlashcardsModal = () => {
      setIsFlashcardsModalOpen(true);
   };

   const closeFlashcardsModal = () => {
      setIsFlashcardsModalOpen(false);
   };

   return (
      <div>
         <Header openFlashcardsModal={openFlashcardsModal} />
         {isFlashcardsModalOpen && (
            <FlashcardsModal closeFlashcardsModal={closeFlashcardsModal} />
         )}
         <FlashCard />
      </div>
   );
}
