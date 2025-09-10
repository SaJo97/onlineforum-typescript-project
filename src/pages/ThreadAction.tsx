import { useNavigate } from "react-router";
import CreateThread from "../components/CreateThread";
import { useAuth } from "../context/authContext";

const ThreadAction = () => {
  const navigate = useNavigate();

  const { currentUser: loggedInUser } = useAuth();
  return loggedInUser ? (
    <CreateThread
      currentUser={loggedInUser}
      onCancel={() => navigate("/")}
      onCreateSuccess={() => navigate("/")}
    />
  ) : (
    <p>Du måste logga in för att skapa en tråd!</p>
  );
};
export default ThreadAction;
