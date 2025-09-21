import { useDispatch, useSelector } from "react-redux";

function RandomNumber() {
  const numbers = useSelector((state: any) => state.random);
  const dispatch = useDispatch();

  const handleGenerate = () => {
    const randomNum = Math.floor(Math.random() * 100);
    dispatch({ type: "add-random", payload: randomNum });
  };

  return (
    <div>
      <h3>{JSON.stringify(numbers)}</h3>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
}

export default RandomNumber;
