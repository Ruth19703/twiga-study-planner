
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectTheme } from "./uiSlice";

function useThemeEffect() {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return theme;
}

export default useThemeEffect;
