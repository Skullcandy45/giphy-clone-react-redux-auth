import { Search, Heart, Flame, LogOut, LogIn } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../APP/authSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const favouritesCount = useSelector((state) => state.gifs.favourites.length);

  const [query, setQuery] = useState("");

  const CATEGORIES = [
    "trending",
    "reactions",
    "sports",
    "entertainment",
    "memes",
    "anime",
    "movies",
  ];

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/search/${query}`);
    setQuery("");
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-black text-white">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3">
        {/* Logo */}
        <Link to="/" className="mr-6 flex items-center gap-2">
          <Flame className="h-6 w-6 text-pink-500" />
          <span className="text-xl font-bold tracking-wide">GIPHY</span>
        </Link>

        {/* Search + Categories */}
        <div className="flex flex-1 items-center gap-6 overflow-x-auto">
          {/* Search */}
          <div className="hidden w-full max-w-md md:flex">
            <div className="flex w-full items-center rounded-full bg-neutral-800 px-4 py-2">
              <button onClick={handleSearch}>
                <Search className="h-4 w-4 text-neutral-400" />
              </button>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Search GIFs"
                className="ml-2 w-full bg-transparent text-sm text-white placeholder-neutral-400 outline-none"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-shrink-0 gap-4">
            {CATEGORIES.map((item) => (
              <NavLink
                key={item}
                to={`/${item}`}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm ${
                    isActive ? "text-pink-400" : "text-neutral-300"
                  } hover:text-pink-400`
                }
              >
                {item}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right actions */}
        <div className="ml-6 flex items-center gap-4">
          {/* Favourites */}
          <Link to="/favourites" className="relative">
            <Heart className="h-5 w-5 hover:text-pink-400" />
            {favouritesCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
                {favouritesCount}
              </span>
            )}
          </Link>

          {/* Auth */}
          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-sm text-neutral-300 hover:text-pink-400"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-1 text-sm text-neutral-300 hover:text-pink-400"
            >
              <LogIn className="h-4 w-4" />
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
