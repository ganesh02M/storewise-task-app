export const addTask = (task) => ({
  type: "ADD_TASK",
  payload: task
});

export const deleteTask = (id) => ({
  type: "DELETE_TASK",
  payload: id
});

export const updateStatus = (id, status) => ({
  type: "UPDATE_STATUS",
  payload: { id, status }
});

export const editTask = (id, title) => ({
  type: "EDIT_TASK",
  payload: { id, title }
});

export const cloneTask = (task) => ({
  type: "CLONE_TASK",
  payload: task
});