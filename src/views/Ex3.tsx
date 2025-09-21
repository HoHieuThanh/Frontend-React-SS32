import { useDispatch, useSelector } from "react-redux";

function Counter() {
    const count = useSelector((state: any) => state.counter);
    const dispatch = useDispatch();
    console.log(count);

    const handleIncrease = () => {
        dispatch({
            type: 'increase'
        })
    }
    const handleDecrease = () => {
        dispatch({
            type: 'decrease'
        })
    }
    
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={handleIncrease}>Tăng</button>
        <button onClick={handleDecrease}>Giảm</button>
    </div>
  )
}

export default Counter