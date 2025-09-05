import { createSlice, configureStore } from "@reduxjs/toolkit";

const defaultTask = [
  { id: "1", title: "Task 1", state: "TASK_INBOX" },
  { id: "2", title: "Task 2", state: "TASK_INBOX" },
  { id: "3", title: "Task 3", state: "TASK_INBOX" },
  { id: "4", title: "Task 4", state: "TASK_INBOX" },
];

const TaskBoxData = {
  tasks: defaultTask,
  status: "idle",
  error: null,
};

export const TasksSlice = createSlice({
  name: "taskbox",
  initialState: TaskBoxData,
  reducers: {
    updateTaskState: (state, action) => {
      const { id, newTaskState } = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id ===id);
      if(taskIndex >= 0){
        state.tasks[taskIndex].state = newTaskState;
      }
    },
  },
});

export const {updateTaskState} = TasksSlice.actions;

const store = configureStore({
    reducer: {
        taskbox: TasksSlice.reducer,
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;