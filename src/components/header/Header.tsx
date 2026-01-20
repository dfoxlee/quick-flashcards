import styles from "./Header.module.css";

export default function Header({
   openFlashcardsModal,
}: {
   openFlashcardsModal: () => void;
}) {
   return (
      <div className={styles.container}>
         <div className={styles.wrapper}>
            <h1 className={styles.title}>Quick Flashcards</h1>
            <div className={styles.btnsWrapper}>
               <button className={`filledBtn`} onClick={openFlashcardsModal}>
                  Flashcards
               </button>
               
            </div>
         </div>
      </div>
   );
}
