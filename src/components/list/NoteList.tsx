import type { allTexts } from "@/types/Text";
import NoteCard from "../note-card/NoteCard";

type NoteListProps = {
  state: allTexts[];
  deleteNote: (id: string) => void;
  setSelectedItem: React.Dispatch<React.SetStateAction<allTexts | undefined>>;
  reference: React.RefObject<HTMLDivElement | null>;
};

export default function NoteList({
  state,
  deleteNote,
  setSelectedItem,
  reference,
}: NoteListProps) {
  const completedCounter = state.filter((item) => item.isDone === true);
  const notCompletedCounter = state.filter((item) => item.isDone === false);

  return (
    <div className="flex flex-col gap-4 mt-8">
      <div className="flex justify-between items-center">
        <div>Your Notes ({state.length})</div>
        <div>
          <span>Completed: {completedCounter.length}</span> •{" "}
          <span>Pending: {notCompletedCounter.length}</span>
        </div>
      </div>
      {state.length > 0 &&
        state?.map((text) => (
          <div key={text.id}>
            <NoteCard
              reference={reference}
              text={text}
              deleteNote={deleteNote}
              setSelectedItem={setSelectedItem}
            />
          </div>
        ))}
    </div>
  );
}
