export const changeToDark = () => {
    return {
      type: "CHANGE_TO_DARK",
      payload: {
        theme: "DarkTheme",
      },
    };
}
export const changeToLight = () => {
  return {
    type: "CHANGE_TO_LIGHT",
    payload: {
      theme: "LightTheme",
    },
  };
};