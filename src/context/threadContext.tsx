import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { loadThreads, saveThreads } from "../data/storage";
import { useComment } from "./commentContext";

type ThreadState = {
  threads: Thread[];
  createThread: (thread: Thread) => void;
  removeThread: (thread: Thread) => void;
  updateThread: (updatedThread: Thread) => void;
  markAsAnswer: (threadId: number, commentId: number) => void;
  deleteComment: (commentId: number) => void;
};

const defaultState: ThreadState = {
  threads: [],
  createThread: () => {},
  removeThread: () => {},
  updateThread: () => {},
  markAsAnswer: () => {},
  deleteComment: () => {},
};

const ThreadContext = createContext<ThreadState>(defaultState);

export const ThreadProvider = ({ children }: PropsWithChildren) => {
  const [threads, setThreads] = useState<Thread[]>([]);
  const { comments, setComments, saveComment } = useComment();

  useEffect(() => {
    const loadedThreads = loadThreads();
    setThreads(loadedThreads);
  }, []);

  const createThread = (thread: Thread) => {
    setThreads((prev) => {
      const updated = [...prev, thread];
      saveThreads(updated);
      return updated;
    });
  };

  const removeThread = (thread: Thread) => {
    // Ta bort tråd
    const updated = threads.filter((t) => t.id !== thread.id);
    setThreads(updated);
    saveThreads(updated);

    // Ta bort tråd kommentarer
    const updatedComments = comments.filter((c) => c.thread !== thread.id);
    setComments(updatedComments);
    saveComment(updatedComments);
  };

  const updateThread = (updatedThread: Thread) => {
    setThreads((prev) => {
      const updated = prev.map((t) =>
        t.id === updatedThread.id ? updatedThread : t
      );
      saveThreads(updated);
      return updated;
    });
  };

  const markAsAnswer = (threadId: number, commentId: number) => {
    //toggla svar - endast ett svar per tråd
    const currentAnswer = comments.find(
      (c) => c.thread === threadId && c.isAnswer
    );

    const isSame = currentAnswer?.id === commentId;

    //uppdatera tråd
    setThreads((prev) => {
      const updatedThreads = prev.map((t) => {
        if (t.id === threadId && t.category === "QNA") {
          return {
            ...t,
            isAnswered: !isSame,
            commentAnswerId: isSame ? undefined : commentId,
          } as QNAThread;
        }
        return t;
      });
      saveThreads(updatedThreads);
      return updatedThreads;
    });
    // console.log("Before update", comments)
    // Uppdatera kommentar
    setComments((prev) => {
      const updatedComments = prev.map((c) => {
        if (c.thread === threadId) {
          return {
            ...c,
            isAnswer: !isSame && c.id === commentId,
          };
        }
        return c;
      });
      // console.log("Updated comments", updatedComments);
      saveComment(updatedComments);
      return updatedComments;
    });
  };

  const deleteComment = (commentId: number) => {
    // Hitta kommentar
    const commentToDelete = comments.find((c) => c.id === commentId);
    if (!commentToDelete) return;

    // radera komment fråm comment state & storage
    const updatedComments = comments.filter((c) => c.id !== commentId);
    setComments(updatedComments);
    saveComment(updatedComments);

    // om markerad som svar, uppdatera tråd
    setThreads((prevThreads) => {
      const updatedThreads = prevThreads.map((thread) => {
        if (
          thread.category === "QNA" &&
          (thread as QNAThread).commentAnswerId === commentId
        ) {
          // avmarkera på tråd
          return {
            ...thread,
            isAnswered: false,
            commentAnswerId: undefined,
          } as QNAThread;
        }
        return thread;
      });
      saveThreads(updatedThreads);
      return updatedThreads;
    });
  };

  return (
    <ThreadContext.Provider
      value={{
        threads,
        createThread,
        removeThread,
        updateThread,
        markAsAnswer,
        deleteComment,
      }}
    >
      {children}
    </ThreadContext.Provider>
  );
};
export function useThread() {
  const context = useContext(ThreadContext);
  if (!context) {
    throw new Error("useThread must be used within an ThreadProvider");
  }
  return context;
}
