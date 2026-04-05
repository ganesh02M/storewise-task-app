const initialState = {
  tasks: [],
  loading: false,
};

export default function taskReducer(state = initialState, action) {
  switch (action.type) {

    
    case "LOAD_TASKS":
      return {
        ...state,
        tasks: action.payload
      };

    
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };

    
    case "UPDATE_STATUS":
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        )
      };

    
    case "EDIT_TASK":
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, title: action.payload.title }
            : task
        )
      };
    case "CLONE_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload]
      };

    default:
      return state;
  }
}
  