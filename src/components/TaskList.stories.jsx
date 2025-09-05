import { Provider } from "react-redux";
import TaskList from "./TaskList";
import { configureStore } from "@reduxjs/toolkit";
import { TasksSlice } from "../lib/store";
import taskStories from "./task.stories";

export default {
  component: TaskList,
  title: "TaskList",
};

const MockedState = {
  tasks: [
    { ...taskStories.Default.args.task, id: "1", title: "Task 1" },
    { ...taskStories.Default.args.task, id: "2", title: "Task 2" },
    { ...taskStories.Default.args.task, id: "3", title: "Task 3" },
    { ...taskStories.Default.args.task, id: "4", title: "Task 4" },
    { ...taskStories.Default.args.task, id: "5", title: "Task 5" },
    { ...taskStories.Default.args.task, id: "6", title: "Task 6" },
    { ...taskStories.Default.args.task, id: "7", title: "Task 7" },
  ],
  status: "idle",
  error: null,
};

const Mockstore = ({ taskboxState, children }) => (
  <Provider
    store={configureStore({
      reducer: {
        taskbox: TasksSlice.reducer,
      },
      preloadedState:{
        taskbox: taskboxState,
      }
    })}
  >
    {children}
  </Provider>
);

export const Default = {
  decorators: [(story) => <Mockstore taskboxState={MockedState}>{story()}</Mockstore>],
};

export const WithPinnedTasks = {
  // args: {
  //   tasks: [
  //     ...Default.args.tasks.slice(0, 5),
  //     { id: 6, title: "Task 6 (pinned)", state: "TASK_PINNED" },
  //   ],
  // },
};

export const Loading = {
  // args: {
  //   tasks: [],
  //   Loading: true,
  // },
};

export const Empty = {
  // args: {
  //   ...Loading.args,
  //   Loading: false,
  // },
};
