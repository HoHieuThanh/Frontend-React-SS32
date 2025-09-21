import { useDispatch, useSelector } from "react-redux";

function ChangeState() {
  const company = useSelector((state: any) => state.changeCompany);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch({ type: "change" });
  };

  return (
    <div>
      <h3>{company}</h3>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}

export default ChangeState;
