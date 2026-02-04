import { Routes, Route } from "react-router-dom";
import DashBoardLayout from "./DashBoard/DashBoardLayout";
import ProtectedRoute from "./Components/ProtectedRoute";

import Homepage from "./Pages/Homepage";
import CategoriesPage from "./Pages/CategoriesPage";
import SearchPage from "./Pages/SearchPage";
import SingleGif from "./Pages/SingleGif";
import Favourites from "./Pages/Favourites";
import NotFound from "./Pages/NotFound";
import Login from "./Pages/Login";

const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />

      {/* App layout */}
      <Route path="/" element={<DashBoardLayout />}>
        <Route index element={<Homepage />} />
        <Route path="search/:query" element={<SearchPage />} />
        <Route
          path="favourites"
          element={
            <ProtectedRoute>
              <Favourites />
            </ProtectedRoute>
          }
        />
        <Route path=":category" element={<CategoriesPage />} />
        <Route path=":type/:slug" element={<SingleGif />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
