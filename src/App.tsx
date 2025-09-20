import { BookOpen } from "lucide-react";
import { useEffect, useReducer, useRef, useState } from "react";
import type { allTexts } from "./types/Text";

import NoteReactHookForm from "./components/form/NoteReactHookForm";
import NoteList from "./components/list/NoteList";

import { Toaster } from "sonner";

type Action =
  | { type: "ADD_NOTE"; payload: allTexts }
  | { type: "UPDATE_NOTE"; payload: allTexts }
  | { type: "DELETE_NOTE"; payload: string };

function reducer(state: allTexts[], action: Action) {
  switch (action.type) {
    case "ADD_NOTE": {
      return [action.payload, ...state];
    }
    case "UPDATE_NOTE": {
      return state.map((stateItem: allTexts) =>
        stateItem.id === action.payload.id ? action.payload : stateItem
      );
    }
    case "DELETE_NOTE": {
      return state.filter(
        (stateItem: allTexts) => stateItem.id != action.payload
      );
    }
  }
}

function init(initialState: allTexts[]): allTexts[] | [] {
  const notes = localStorage.getItem("notes");

  if (notes !== null) {
    return JSON.parse(notes);
  }
  return initialState;
}

function App() {
  const [state, dispatch] = useReducer(reducer, [], init);
  const [selectedItem, setSelectedItem] = useState<allTexts | undefined>(
    undefined
  );
  const referanceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(state));
  }, [state]);

  function addNote(note: allTexts) {
    dispatch({ type: "ADD_NOTE", payload: note });
  }

  function updateNote(note: allTexts) {
    dispatch({ type: "UPDATE_NOTE", payload: note });
  }

  function deleteNote(id: string) {
    dispatch({ type: "DELETE_NOTE", payload: id });
  }

  return (
    <div className="flex flex-col items-center min-h-screen">
      <div className="max-w-2xl w-full mt-12">
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex justify-center gap-1">
            <BookOpen />
            Textbook Notes App
          </div>
          <div className="text-center">
            Organize your study notes with ease. Add, edit, and manage your
            textbook notes all in one place.
          </div>
        </div>
        <Toaster richColors position="top-center" />

        <NoteReactHookForm
          reference={referanceRef}
          addNote={addNote}
          updateNote={updateNote}
          selectedNote={selectedItem}
          setSelectedItem={setSelectedItem}
        />

        <NoteList
          reference={referanceRef}
          state={state}
          deleteNote={deleteNote}
          setSelectedItem={setSelectedItem}
        />
      </div>
    </div>
  );
}

export default App;
