import { useState } from "react";
import TaskStages from "./TaskStages";




function TaskItem({ name, link, quarter, status, deleteTask, editTask, stages, taskId, employees, onStagesChange }) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <>
      <tr>

        <td>{name}</td>
        <td><a href={link} target="_blank">Открыть задачу</a></td>
        <td>{quarter}</td>
        <td>{status}</td>
        <td><button onClick={deleteTask}>Удалить</button>
          <button onClick={editTask}>Редактировать</button>
          <button onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Скрыть" : "Подробнее"}
          </button></td>
      </tr>
      {isExpanded && (
        <tr>
          <td colSpan="5">
            <TaskStages stages={stages} taskId={taskId} employees={employees} onStagesChange={onStagesChange} />
          </td>
        </tr>
      )}
    </>
  )
}

export default TaskItem