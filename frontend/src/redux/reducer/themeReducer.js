const initialState = {
  themes: "Light",
};

export const themeReducer = (state = initialState, action) => {
  if (action.type === "CHANGE_TO_DARK") {
    console.log("Theme changed to dark");
    console.log(state);
    return {
        themes: "Dark"
    };
  } else if (action.type === "CHANGE_TO_LIGHT") {
    console.log("Theme changed to Light;");
    console.log(state);
    return {
      themes: "Light",
    };
  } else {
    return state;
  }
};

