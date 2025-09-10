import { useNavigate } from "react-router";
import ThreadList from "../components/ThreadList";

const Threads = () => {
  const navigate = useNavigate();
  return (
    <div>
      <ThreadList onSelect={(id) => navigate(`/thread/${id}`)} />
    </div>
  );
};
export default Threads;
