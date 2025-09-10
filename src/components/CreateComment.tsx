import React, { useState } from "react";

interface Props {
  threadId: number;
  onAdd: (comment: Comments) => void;
  onCancel: () => void;
  currentUser: User;
}

const CreateComment = ({ threadId, onAdd, onCancel, currentUser }: Props) => {
  const [content, setContent] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) {
      alert("Kommentar kan inte vara tom");
      return;
    }
    const newComment: Comments = {
      id: Date.now(),
      thread: threadId,
      content: content.trim(),
      creator: currentUser,
      isAnswer: false,
    };
    onAdd(newComment);
    setContent("");
  }

  return (
    <form className="create-comment" onSubmit={handleSubmit}>
      <label>
        Kommentar:
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          maxLength={500}
          required
        />
      </label>
      <div className="buttons">
        <button type="submit">Skicka</button>
        <button type="button" onClick={onCancel}>
          Avbryt
        </button>
      </div>
    </form>
  );
};

export default CreateComment;
