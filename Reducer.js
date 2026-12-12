const initialState = {
  items: []
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_ITEM":
      state.items.push(action.payload);
      return state;

    case "REMOVE_ITEM":
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
      return state;

    default:
      return state;
  }
}

export default reducer;
