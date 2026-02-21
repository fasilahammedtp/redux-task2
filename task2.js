import { createStore, combineReducers } from "redux";

//counter reducer
const initialCounterState = {
  value: 0
};

function counterReducer(state = initialCounterState, action) {
  switch (action.type) {
    case "INCREMENT":
      return { value: state.value + 1 };

    case "DECREMENT":
      return { value: state.value - 1 };

    default:
      return state;
  }
}

//user reducer
const initialUserState = {
  name: "",
};

function userReducer(state = initialUserState, action) {
  switch (action.type) {
    case "SET_NAME":
      return { name: action.payload };

    default:
      return state;
  }
}

//combine reducers
const rootReducer = combineReducers({
  counter: counterReducer,
  user: userReducer
});

//create stoe
const store = createStore(rootReducer);

//subscribe
store.subscribe(() => {
  console.log("Updated State:", store.getState());
});

//dispatch actions
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "SET_NAME", payload: "Fasil" });
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "DECREMENT" });