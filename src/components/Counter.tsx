import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { increment, decrement, reset } from "../features/counter/counterSlice";
import { Wrapper, Value, ButtonGroup, History } from "../styles/CounterStyles";

export default function Counter() {
    const value = useSelector((state: RootState) => state.counter.value);
    const history = useSelector((state: RootState) => state.counter.history);
    const dispatch = useDispatch();

    return (
        <Wrapper>
            <h2>Redux Counter</h2>
            <Value>{value}</Value>

            <ButtonGroup>
                <button onClick={() => dispatch(decrement())}>-1</button>
                <button onClick={() => dispatch(increment())}>+1</button>
                <button onClick={() => dispatch(reset())}>Reset</button>
            </ButtonGroup>

            <History>
                <strong>History:</strong>
                {history.length ? (
                    history.map((v, i) => <span key={i}>{v}</span>)
                ) : (
                    <p>No actions yet</p>
                )}
            </History>
        </Wrapper>
    );
}
