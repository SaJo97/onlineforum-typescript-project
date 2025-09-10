import { useParams } from "react-router";
import { useThread } from "../context/threadContext";
import { useComment } from "../context/commentContext";
import ThreadDetail from "../components/ThreadDetail";

const ThreadDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { threads } = useThread();
  const { comments, addComment } = useComment();
  const threadId = Number(id);

  const thread = threads.find((t) => t.id === threadId);
  const threadComments = comments.filter((c) => c.thread === threadId);
  return (
    <ThreadDetail
      thread={thread}
      comments={threadComments}
      onAddComment={addComment}
    />
  );
};
export default ThreadDetailPage;
