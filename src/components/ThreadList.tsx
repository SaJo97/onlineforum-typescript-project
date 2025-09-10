import { useState } from "react";
import { useThread } from "../context/threadContext";
interface Props {
  onSelect: (id: number) => void;
}
const ThreadList = ({ onSelect }: Props) => {
  const { threads } = useThread();
  const [selectedTag, setSelectedTag] = useState("All");
  if (threads.length === 0) return <p>Inga trådar skapade än.</p>;

  // Extrahera alla unika taggar
  const allTags = Array.from(
    new Set(threads.flatMap((t) => t.tags.map((tag) => tag.name)))
  );

  // Filtrera trådar baserat på vald tag
  const filteredThreads =
    selectedTag === "All"
      ? threads
      : threads.filter((t) => t.tags.some((tag) => tag.name === selectedTag));
  return (
    <div className="thread-list">
      <div className="header-box">
        <strong>Threads</strong>
        <small>
          Tags:
          {/* Dropdown för tag-filter */}
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
          >
            <option value="All">Alla taggar</option>
            {allTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </small>
      </div>

      {filteredThreads.map((thread) => (
        <div
          key={thread.id}
          className="thread-card"
          onClick={() => onSelect(thread.id)}
          tabIndex={0}
          role="button"
          onKeyDown={(e) => {
            if (e.key === "Enter") onSelect(thread.id);
          }}
        >
          <h3>{thread.title}</h3>
          <p>
            <strong>Kategori:</strong> {thread.category}
          </p>
          <p>
            <small>
              Skapad: {new Date(thread.creationDate).toLocaleString()}
            </small>
          </p>
          <p>
            {thread.description.length > 100
              ? thread.description.slice(0, 100) + "..."
              : thread.description}
          </p>
          <p>
            <em>
              Av:{" "}
              {thread.creator.userName.charAt(0).toUpperCase() +
                thread.creator.userName.slice(1)}
            </em>
          </p>
          <div>
            <small>
              Tags:
              <ul className="tag-preview">
                {thread.tags.map((tag) => (
                  <li className="tag" key={tag.id}>
                    {tag.name}
                  </li>
                ))}
              </ul>
            </small>
          </div>
        </div>
      ))}
    </div>
  );
};
export default ThreadList;
