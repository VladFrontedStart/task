
import { useState } from 'react';
import TaskItem from "./TaskItem";


function TaskList({ tasks, setTasks, employees }) {


  // список задач для вывода в таблицу
  const [newTaskStatus, setNewTaskStatus] = useState("Готово к планированию");
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskLink, setNewTaskLink] = useState('');
  const [newTaskQuarter, setNewTaskQuarter] = useState("Q1 2027");
  const [selectedQuarter, setSelectedQuarter] = useState("Q1 2027"); //выбранный квартал
  const [editingTask, setEditingTask] = useState(null);
  const [searchTask, setSearchTask] = useState('');
  const [selectedStatus, setSelectedStatus] = useState("Все статусы")
  const [currentPage, setCurrentPage] = useState(1);
  const quarterTasks = tasks.filter((task) => task.quarter === selectedQuarter)
  const filteredTasks = quarterTasks.filter((task) =>
    task.name.toLowerCase().includes(searchTask.toLowerCase()) && (selectedStatus === "Все статусы" || task.status === selectedStatus))
    ; // фильтрация по наименованию и статусу заявки
  const totalTasks = quarterTasks.length; // количество задач в квартале
  const completedTasks = quarterTasks.filter((task) => task.status === "Готово") // задачи в статусе "Готово"
  const completedCount = completedTasks.length;
  const completionTasks = completedCount / totalTasks * 100
  const itemsPerPage = 5; // кол-во задач на одной странице
  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage) //общее кол-во страниц// матх.сеил - округляем число в верх. в фильтередтаск - считаем сразу задачи отфильтрованные

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage;

  const currentTasks =
    filteredTasks.slice(startIndex, endIndex)



  const addTask = () => {
    // Проверяем, заполнено ли название задачи
    if (newTaskName.trim() === '') {
      alert("Введите название задачи");
      return;
    }

    // Если задача выбрана для редактирования
    if (editingTask) {
      const updatedTasks = tasks.map((task) => {
        // Ищем задачу, которую нужно изменить
        if (task.id === editingTask.id) {
          return {
            ...task,
            name: newTaskName,
            link: newTaskLink,
            quarter: newTaskQuarter,
            status: newTaskStatus
          };
        }

        // остальные задачи оставляем без изменений
        return task;
      }
      );

      // Сохраняем обновлённый массив
      setTasks(updatedTasks);
    } else {
      
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          name: newTaskName,
          link: newTaskLink,
          quarter: newTaskQuarter,
          status: newTaskStatus,
          stages: {
            AN: { employeeId: "", hours: "", completed: false },
            AC: { employeeId: "", hours: "", completed: false },
            BE: { employeeId: "", hours: "", completed: false },
            FE: { employeeId: "", hours: "", completed: false }
          }
        }

      ])
    }
    setNewTaskName('')
    setNewTaskLink('')
    setEditingTask(null);;

  };
  const cancelEdit = () => {
    setNewTaskName('');
    setNewTaskLink('');
    setNewTaskQuarter("Q1 2027");
    setNewTaskStatus("Готово к планированию");
    setEditingTask(null);

  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const editTask = (task) => {
    setEditingTask(task);
    setNewTaskName(task.name);
    setNewTaskLink(task.link);
    setNewTaskQuarter(task.quarter);
    setNewTaskStatus(task.status);
  }

  const updateTaskStages = (taskId, updatedStages) => {
    setTasks(tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, stages: updatedStages }
      }
      return task;
    }))
  }

  console.log(quarterTasks)
  console.log(totalTasks)
  console.log(completedTasks)
  console.log("Кол во выполненных задач", completedCount)
  console.log("Процент", completionTasks)

  return (
    <div className="task-list">
      <h2 className="task-list__title">Список задач</h2>
      <h4 className="task-list__description">Фильтры</h4>
      <div className="task-list__filters">


        <input className="task-list__input" type="text"
          placeholder="Поиск задачи"
          value={searchTask}
          onChange={(event) => {
            setSearchTask(event.target.value);
            setCurrentPage(1)
          }} />
        {/* так же при поиске задаче - стартовая страница равняются 1 */}
        <select className="task-list__select"
          value={selectedStatus}
          onChange={(event) => {
            setSelectedStatus(event.target.value);
            setCurrentPage(1)
          }}
        >
          <option value="Все статусы">Все статусы</option>
          <option value="Готово к планированию">Готово к планированию</option>
          <option value="Запланировано">Запланировано</option>
          <option value="В работе">В работе</option>
          <option value="Блок-фактор">Блок-фактор</option>
          <option value="Готово">Готово</option>
        </select>
        <select className="task-list__select"
          value={selectedQuarter}
          onChange={(event) => { setSelectedQuarter(event.target.value); setCurrentPage(1) }}>
          {/* При выборе квартала страница сбрасывается на первую */}
          <option value="Q1 2027">Q1 2027</option>
          <option value="Q2 2027">Q2 2027</option>
          <option value="Q3 2027">Q3 2027</option>
          <option value="Q4 2027">Q4 2027</option>
        </select>
      </div>
      <div className="task-list__form">
        <input className="task-list__input" placeholder="Наименование задачи" value={newTaskName} onChange={(event) => setNewTaskName(event.target.value)} />
        <input className="task-list__input" placeholder="Ссылка на задачу" value={newTaskLink} onChange={(event) => setNewTaskLink(event.target.value)} />
        <select className="task-list__select"
          value={newTaskQuarter}
          onChange={(event) => setNewTaskQuarter(event.target.value)}>
          <option value="Q1 2027">Q1 2027</option>
          <option value="Q2 2027">Q2 2027</option>
          <option value="Q3 2027">Q3 2027</option>
          <option value="Q4 2027">Q4 2027</option>
        </select>
        <select className="task-list__select"
          value={newTaskStatus}
          onChange={(event) => setNewTaskStatus(event.target.value)}>
          <option value="Готово к планированию">Готово к планированию</option>
          <option value="Запланировано">Запланировано</option>
          <option value="В работе">В работе</option>
          <option value="Блок-фактор">Блок-фактор</option>
          <option value="Готово">Готово</option>

        </select>
        <div className="task-list__actions"><button className="task-list__button" onClick={addTask}>{editingTask ? "Сохранить изменения" : "Добавить задачу"}</button>
          {editingTask && (
            <button className="task-list__button task-list__button--cancel" onClick={cancelEdit}>
              Отмена
            </button>
          )}</div>
      </div>
      <div className="task-list__table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Название</th>
              <th>Ссылка</th>
              <th>Квартал</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {currentTasks.map((task) => (
              <TaskItem key={task.id}

                name={task.name}
                link={task.link}
                quarter={task.quarter}
                status={task.status}
                stages={task.stages}
                onStagesChange={(updatedStages) =>
                  updateTaskStages(task.id, updatedStages)
                }
                employees={employees}
                deleteTask={() => deleteTask(task.id)}
                editTask={() => editTask(task)}

              />
            ))}
          </tbody>
        </table>
        <div className="task-list__pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Назад</button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              className={currentPage === index + 1 ? "active" : ""}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Вперед</button>
        </div>
        <div className="task-list__stats">

          <div className="task-list__stat-card">
            <h3>Всего задач</h3>
            <p>{totalTasks}</p>
          </div>

          <div className="task-list__stat-card">
            <h3>Выполнено</h3>
            <p>{completedCount}</p>
          </div>

          <div className="task-list__stat-card">
            <h3>Выполнение квартала</h3>
            <p>{completionTasks.toFixed(1)}%</p>
          </div>

        </div>
      </div>
    </div >

  )
}

export default TaskList;