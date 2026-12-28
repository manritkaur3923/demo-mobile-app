import { StyleSheet, Text, View } from "react-native";
import React, { createContext, useContext, useState } from "react";

// Defines the structure of a note
type Note = {
  id: string;
  title: string;
  description: string;
};

type NotesContextType = {
  notes: Note[];
  addNote: (title: string, description: string) => void;
};

const NotesContext = createContext<NotesContextType | null>(null);

// Makes notes accessible to other screens
export const NotesProvider = ({ children }: { children: React.ReactNode }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const addNote = (title: string, description: string) => {
    const newNote = {
      id: Date.now().toString(),
      title,
      description,
    };

    setNotes((prevNotes) => [...prevNotes, newNote]);
  };
  return (
    <NotesContext.Provider value={{ notes, addNote }}>
      {children}
    </NotesContext.Provider>
  );
};

// Lets screens access the shared data
export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used inside NotesProvider");
  }
  return context;
};
