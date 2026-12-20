function TaskStages({ stages, employees, onStagesChange }) {
  // этапы по умолчанию для задач, у которых ещё нет сохранённых этапов
  const defaultStages = {
    AN: { employeeId: "", hours: "", completed: false },
    AC: { employeeId: "", hours: "", completed: false },
    BE: { employeeId: "", hours: "", completed: false },
    FE: { employeeId: "", hours: "", completed: false }
  };

  // Названия этапов, которые будем отображать в таблице
  const stageList = [
    { id: "AN", title: "AN - Анализ" },
    { id: "BE", title: "BE - Backend" },
    { id: "FE", title: "FE - Frontend" },
    { id: "AC", title: "AC - Приёмка" }
  ];

  // Получаем сотрудников, подходящих для конкретного этапа
  const getEmployeesByStage = (stage) => {

    const role = stage === "AC" ? "AN" : stage;

    return employees.filter((employee) => employee.role === role);
  };


  const currentStages = stages || defaultStages;


  const updateStage = (stage, field, value) => {
    onStagesChange({
      ...currentStages,
      [stage]: {
        ...currentStages[stage],
        [field]: value
      }
    });
  };

  return (
    <div className="task-stages">
      <h3 className="task-stages__title">Этапы работ</h3>

      <table className="task-stages__table">
        <thead>
          <tr>
            <th>Этап</th>
            <th>Исполнитель</th>
            <th>Часы</th>
            <th>Выполнено</th>
          </tr>
        </thead>

        <tbody>
          {stageList.map((stage) => {
            // Получаем данные текущего этапа
            const stageData = currentStages[stage.id];

            return (
              <tr key={stage.id}>
                <td>{stage.title}</td>


                <td>
                  <select
                    value={stageData.employeeId}
                    onChange={(event) =>
                      updateStage(
                        stage.id,
                        "employeeId",
                        event.target.value
                      )
                    }
                  >
                    <option value="">Выбери сотрудника</option>

                    {getEmployeesByStage(stage.id).map((employee) => (
                      <option key={employee.id} value={employee.id}>
                        {employee.name}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <input
                    type="number"
                    value={stageData.hours}
                    onChange={(event) =>
                      updateStage(
                        stage.id,
                        "hours",
                        Number(event.target.value)
                      )
                    }
                  />
                </td>

                <td>
                  <input
                    type="checkbox"
                    checked={stageData.completed}
                    onChange={(event) =>
                      updateStage(
                        stage.id,
                        "completed",
                        event.target.checked
                      )
                    }
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TaskStages;
