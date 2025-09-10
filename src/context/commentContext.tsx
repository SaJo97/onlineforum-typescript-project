import React, {
  createContext,
  PropsWithChildren,
  useState,
  useEffect,
  useContext,
} from "react";
import { loadComments, saveComments } from "../data/storage";

type CommentContextType = {
  comments: Comments[];
  addComment: (comment: Comments) => void;
  setComments: React.Dispatch<React.SetStateAction<Comments[]>>; // setter blir tillgänlig
  saveComment: (comments: Comments[]) => void;
};

const defaultState: CommentContextType = {
  comments: [],
  addComment: () => {},
  setComments: () => {},
  saveComment: () => {},
};

export const CommentContext = createContext<CommentContextType>(defaultState);

export const CommentProvider = ({ children }: PropsWithChildren) => {
  const [comments, setComments] = useState<Comments[]>([]);

  useEffect(() => {
    const loadedComments = loadComments();
    setComments(loadedComments);
  }, []);

  const addComment = (comment: Comments) => {
    setComments((prev) => {
      const updated = [...prev, comment];
      saveComments(updated);
      return updated;
    });
  };
  const saveComment = (comment: Comments[]) => {
    saveComments(comment);
  };

  return (
    <CommentContext.Provider
      value={{ comments, addComment, setComments, saveComment }}
    >
      {children}
    </CommentContext.Provider>
  );
};
export function useComment() {
  const context = useContext(CommentContext);
  if (!context) {
    throw new Error("useComment must be used within an CommentProvider");
  }
  return context;
}
