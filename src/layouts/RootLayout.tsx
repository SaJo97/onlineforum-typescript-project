import { Outlet } from "react-router";
import Navbar from "../components/ui/Navbar";

const RootLayout = () => {
  return (
    <div className="App">
      <Navbar />
      <div>
        <Outlet />
      </div>
    </div>
  );
};
export default RootLayout;
