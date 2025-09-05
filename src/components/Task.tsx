type TaskType = {
  id: string | number;
  title: string;
  state: string;
};

type TaskProps = {
  task: TaskType;
};

export default function Task({ task: { id, title, state } }: TaskProps) {
  return (
    <div className={`list-item ${state}`}>
      <label htmlFor="check" className="checkbox" >
        <input
          type="checkbox"
          name="checked"
          id={`archiveTask-${id}`}
        />
        <span className="checkbox-custom" />
      </label>
      <label htmlFor="title" className="title" >
        <input
          type="text"
          value={title}
          readOnly={true}
          name="title"
          placeholder="Task title"
        />
      </label>

      {state !== "TASK_ARCHIVED" && (
        <button className="pin-button" id={`pinTask-${id}`} aria-label={`pinTask-${id}`}>
            <span className="icon-star"></span>
        </button>
      )}
    </div>
  );
}
