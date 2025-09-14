import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "../features/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.value);
  const dispatch = useDispatch();

  return (
    <>
      <div>
        <h2>count : {count}</h2>
        <button onClick={() => dispatch(increment())}>increment</button>
        <button onClick={() => dispatch(decrement())}>decrement</button>
        <button onClick={() => dispatch(reset())}>reset</button>
      </div>
    </>
  );
};
export default Counter;
