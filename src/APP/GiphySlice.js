import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { GiphyFetch } from "@giphy/js-fetch-api";

const gf = new GiphyFetch(import.meta.env.VITE_GIPHY_KEY);

const loadFavourites = () => {
  try {
    const savedFav = localStorage.getItem("fav");
    return savedFav ? JSON.parse(savedFav) : [];
  } catch (error) {
    console.error("Could not read favourites from localStorage");
    return [];
  }
};

const saveFavourites = (favourites) => {
  try {
    localStorage.setItem("fav", JSON.stringify(favourites));
  } catch (error) {
    console.error("Could not save favourites to localStorage");
  }
};

const initialState = {
  loading: false,
  gifs: [],
  trendingGifs: [],
  singleGif: null,
  relatedGifs: [],
  favourites: loadFavourites(),
  error: null,
};

export const fetchTrendingGifs = createAsyncThunk(
  "gifs/fetchTrending",
  async () => {
    const { data } = await gf.trending();
    return data;
  },
);

export const fetchGifs = createAsyncThunk(
  "gifs/fetchGifs",
  async ({ type, query }) => {
    let response;

    // search & category both use search endpoint
    if (type === "search" || type === "category") {
      response = await gf.search(query);
    }

    return response.data;
  },
);

export const fetchSingleGif = createAsyncThunk(
  "gifs/fetchSingleGif",
  async ({ id }) => {
    const { data } = await gf.gif(id);
    return data;
  },
);

export const fetchRelatedGifs = createAsyncThunk(
  "gifs/fetchRelatedGifs",
  async ({ id }) => {
    const { data } = await gf.related(id);
    return data;
  },
);

const gifsSlice = createSlice({
  name: "gifs",
  initialState,
  reducers: {
    addFavourites: (state, action) => {
      const exists = state.favourites.some(
        (gif) => gif.id === action.payload.id,
      );

      if (!exists) {
        state.favourites.push(action.payload);
      } else {
        state.favourites = state.favourites.filter(
          (gif) => gif.id !== action.payload.id,
        );
      }

      saveFavourites(state.favourites);
    },
  },
  extraReducers: (builder) => {
    builder
      /* TRENDING */
      .addCase(fetchTrendingGifs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrendingGifs.fulfilled, (state, action) => {
        state.loading = false;
        state.trendingGifs = action.payload;
      })
      .addCase(fetchTrendingGifs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      /* SEARCH / CATEGORY */
      .addCase(fetchGifs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGifs.fulfilled, (state, action) => {
        state.loading = false;
        state.gifs = action.payload;
      })
      .addCase(fetchGifs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      /* SINGLE GIF */
      .addCase(fetchSingleGif.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSingleGif.fulfilled, (state, action) => {
        state.loading = false;
        state.singleGif = action.payload;
      })
      .addCase(fetchSingleGif.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      /* RELATED */
      .addCase(fetchRelatedGifs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRelatedGifs.fulfilled, (state, action) => {
        state.loading = false;
        state.relatedGifs = action.payload;
      })
      .addCase(fetchRelatedGifs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addFavourites } = gifsSlice.actions;
export default gifsSlice.reducer;
