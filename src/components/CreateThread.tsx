import React, { useState } from "react";
import { useThread } from "../context/threadContext";

type ThreadFormProps = {
  currentUser: User;
  onCancel: () => void;
  onCreateSuccess?: () => void;
};
const CreateThread = ({
  currentUser,
  onCancel,
  onCreateSuccess,
}: ThreadFormProps) => {
  const { createThread } = useThread();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ThreadCategory>("THREAD");
  const [description, setDescription] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<ThreadTag[]>([]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert("Titel och beskrivning krävs");
      return;
    }
    if (tags.length === 0) {
      alert("Minst en tag krävs.");
      return;
    }
    if (tags.length > 5) {
      alert("För många tags, ta bort några.");
      return;
    }
    const _newThread: Thread = {
      id: Date.now(),
      title: title.trim(),
      category,
      creationDate: new Date().toISOString(),
      description: description.trim(),
      creator: currentUser,
      tags,
    };
    createThread(_newThread);
    if (onCreateSuccess) {
      onCreateSuccess();
    }
  }
  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === " " && tagInput.trim()) {
      e.preventDefault(); // Hindrar space från att faktiskt bli ett tecken
      if (tagInput.length > 7) {
        alert("För lång tag, korta ner den");
        return;
      }

      const newTag: ThreadTag = {
        id: Date.now() + Math.random(), // Gör ID unikt
        name: tagInput.trim(),
      };

      // Undvik duplicerade tags
      if (
        !tags.some((t) => t.name.toLowerCase() === newTag.name.toLowerCase())
      ) {
        setTags((prev) => [...prev, newTag]);
      }

      setTagInput(""); // Töm input-fältet
    }
  };
  return (
    <div className="create-thread-container">
      <form className="create-thread" onSubmit={handleSubmit}>
        <h2>Skapa ny tråd</h2>
        <label>
          Titel:
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            maxLength={100}
          />
        </label>
        <label>
          Kategori:
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ThreadCategory)}
          >
            <option value="THREAD">Tråd</option>
            <option value="QNA">Fråga & Svar</option>
          </select>
        </label>
        <label>
          Beskrivning:
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={5}
            maxLength={1000}
          />
        </label>
        <label>
          Taggar (tryck på mellanslag för att lägga till):
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Skriv en tag och tryck på mellanslag"
          />
        </label>
        <div className="tag-preview">
          {tags.map((tag) => (
            <span key={tag.id} className="tag">
              {tag.name}{" "}
              <button
                className="tag-style"
                type="button"
                onClick={() => setTags(tags.filter((t) => t.id !== tag.id))}
              >
                &times;
              </button>
            </span>
          ))}
        </div>

        <div className="buttons">
          <button type="submit">Skapa</button>
          <button type="button" onClick={onCancel}>
            Avbryt
          </button>
        </div>
      </form>
    </div>
  );
};
export default CreateThread;
