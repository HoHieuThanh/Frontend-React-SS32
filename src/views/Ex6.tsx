import { useDispatch, useSelector } from "react-redux";

function ThemeToggle() {
  const theme = useSelector((state: any) => state.theme);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "toggle" });
  };

  const styles = {
    backgroundColor: theme === "light" ? "#fff" : "#222",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={styles}>
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleToggle}
        />
        {theme === "light" ? " Sáng" : " Tối"}
      </label>
    </div>
  );
}

export default ThemeToggle;
