import { configureStore } from "@reduxjs/toolkit";

// import rootReducer from "./reducers/rootReducer.js";
import rootReducer from "./reducers/rootReducer.js";
import formDataReducer from "./APP/slice/formDataSlice.js";
import complexReducer from "./APP/Api/services.js";
import modalHolder from "./APP/slice/modalSlie.js";
import filtersSliceReducer from "./APP/slice/filtersSlice.js";

export const store = configureStore({
  reducer: {
    modal: modalHolder,
    formData: formDataReducer,
    complex: complexReducer,
    filters: filtersSliceReducer,
    reducer: rootReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
