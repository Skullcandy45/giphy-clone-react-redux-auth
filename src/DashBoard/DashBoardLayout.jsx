import { Outlet } from "react-router-dom";
import Header from "../Components/Header";

const DashBoardLayout = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-black text-white">
        <Outlet />
      </main>
    </>
  );
};

export default DashBoardLayout;
