import React, { useEffect, useState } from "react";
import CreateComment from "./CreateComment";
import { useAuth } from "../context/authContext";
import { useThread } from "../context/threadContext";
import { useNavigate } from "react-router";

interface Props {
  thread?: Thread;
  comments: Comments[];
  onAddComment: (comment: Comments) => void;
}

const ThreadDetail = ({ thread, comments, onAddComment }: Props) => {
  const [showCommentForm, setShowCommentForm] = useState(false);
  const { currentUser: loggedInUser } = useAuth();
  const navigate = useNavigate();
  const { removeThread, markAsAnswer, updateThread, deleteComment } =
    useThread();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  useEffect(() => {
    if (thread) {
      setEditTitle(thread.title);
      setEditDescription(thread.description);
    }
  }, [thread]);

  if (!thread) return <p>Tråd hittades inte.</p>;

  const canLock =
    loggedInUser?.id === thread.creator.id || loggedInUser?.isModerator;

  const canEdit = loggedInUser?.id === thread.creator.id;

  const toggleLock = () => {
    if (!thread) return;
    updateThread({ ...thread, locked: !thread.locked });
  };

  const handleDelete = () => {
    if (window.confirm("Är du säker på att du vill ta bort tråden?")) {
      // kan göras en modal
      removeThread(thread);
      navigate("/");
    }
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateThread({
      ...thread,
      title: editTitle,
      description: editDescription,
    });
    setIsEditing(false);
  };
  return (
    <div className="thread-detail">
      <h2>{thread.title}</h2>
      <p>
        <strong>Kategori:</strong> {thread.category}
      </p>
      <p>
        <em>
          Skapad av{" "}
          {thread.creator.userName.charAt(0).toUpperCase() +
            thread.creator.userName.slice(1)}{" "}
          den {new Date(thread.creationDate).toLocaleString()}
        </em>
      </p>
      <p>{thread.description}</p>
      <hr />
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
      <hr />

      <h3>Kommentarer ({comments.length})</h3>
      {comments.length === 0 && <p>Inga kommentarer än.</p>}

      {/* Editera tråd */}
      {canEdit && !isEditing && (
        <button className="edit-btn" onClick={() => setIsEditing(true)}>
          Redigera tråd
        </button>
      )}
      {isEditing && (
        <form className="edit-form" onSubmit={handleEditSubmit}>
          <label>
            Titel:
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
          </label>
          <label>
            Beskrivning:
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              required
            />
          </label>
          <div className="edit-form-btn">
            <button type="submit">Spara</button>
            <button type="button" onClick={() => setIsEditing(false)}>
              Avbryt
            </button>
          </div>
        </form>
      )}

      {canLock && (
        <>
          <hr />
          <button className="lock space-x" onClick={toggleLock}>
            {thread.locked ? "Lås upp" : "Lås"}
          </button>
          <button className="remove space-x" onClick={handleDelete}>
            Ta bort
          </button>
        </>
      )}
      {/* komment form visas inte om tråd låst */}
      {!thread.locked ? (
        loggedInUser ? (
          showCommentForm ? (
            <CreateComment
              threadId={thread.id}
              onAdd={(comment) => {
                onAddComment(comment);
                setShowCommentForm(false);
              }}
              onCancel={() => setShowCommentForm(false)}
              currentUser={loggedInUser}
            />
          ) : (
            <button
              className="comment-btn"
              onClick={() => setShowCommentForm(true)}
            >
              Kommentera
            </button>
          )
        ) : (
          <p>Logga in för att kommentera!</p>
        )
      ) : (
        <p>Denna tråd är låst och kan inte kommenteras!</p>
      )}

      <ul className="comment-list">
        {comments.map((c) => (
          <li key={c.id} className={`comment ${c.isAnswer ? "answer" : ""}`}>
            {c.isAnswer && <strong className="answer-tag">✔ Svar</strong>}

            <p>{c.content}</p>
            <p>
              <em>
                Av:{" "}
                {c.creator.userName.charAt(0).toUpperCase() +
                  c.creator.userName.slice(1)}
              </em>
            </p>

            {/* Visa "markera som svar"-knapp om tillåtet */}
            {thread.category === "QNA" &&
              loggedInUser &&
              loggedInUser.id === thread.creator.id && (
                <button
                  className="mark-answer-btn"
                  onClick={() => markAsAnswer(thread.id, c.id)}
                >
                  {c.isAnswer ? "Avmarkera som svar" : "Markera som svar"}
                </button>
              )}

            {/* Ta bort kommentar */}
            {loggedInUser?.id === thread.creator.id ||
              (loggedInUser?.isModerator && (
                <button
                  className="delete-comment-btn"
                  onClick={() => {
                    if (window.confirm("Vill du ta bort kommentaren?")) {
                      deleteComment(c.id);
                    }
                  }}
                >
                  Ta bort kommentar
                </button>
              ))}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ThreadDetail;
