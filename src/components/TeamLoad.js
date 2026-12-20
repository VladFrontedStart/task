import { useState } from 'react';
import EmployeeItem from './EmployeeItem';

function TeamLoad({ employees, setEmployees }) {



  const [newEmployeeName, setNewEmployeeName] = useState('');
  const [newEmployeeRole, setNewEmployeeRole] = useState('AN');


  const [selectedEmployee, setSelectedEmployee] = useState('');   //выбираем сотрудника, которому добавляем ресурсы
  const [selectedResourceQuarter, setSelectedResourceQuarter] = useState('Q1 2027'); // выбранный квартал
  const [resourceHours, setResourceHours] = useState(''); // количество свободных ресурсов



  const deleteEmployee = (id) => {
    setEmployees(employees.filter((user) => user.id !== id))
  } //удаляем сотруднкиа по ID

  const addResource = () => {
    if (selectedEmployee === '') {
      alert("Выбери сотрудника")
      return
    } else if (resourceHours === '') {
      alert("Укажите количество часов")
      return
    }

    const hours = Number(resourceHours)
    if (hours < 0) {
      alert("Кол-во часов не может быть отрицательным")
      return
    }
    const employee = employees.find((user) => user.id === selectedEmployee);

    const existingResource = employee.resources.find(
      (resource) => resource.quarter === selectedResourceQuarter
    );
    if (existingResource) {
      // если рсурс на этот квартал уже существует - обновляем часы
      setEmployees(employees.map((user) => {
        if (user.id === selectedEmployee) {
          return {
            ...user,
            resources: user.resources.map((resource) => {
              if (resource.quarter === selectedResourceQuarter) {
                // создаем новый объект ресурса с обновлёнными часами
                return {
                  ...resource,
                  hours: hours
                };
              } else {
                // Остальные кварталы оставляем без изменений
                return resource;
              }
            })
          };
        } else {
          return user;
        }
      }));
    } else {
      // Если ресурса на этот квартал ещё нет - добавляем новый
      setEmployees(employees.map((user) => {
        if (user.id === selectedEmployee) {
          return {
            ...user,
            resources: [
              ...user.resources,
              {
                quarter: selectedResourceQuarter,
                hours: hours
              }
            ]
          };
        } else {
          return user;
        }
      }));
    }
    setResourceHours('');
  }
  return (
    <div className="team-load">
      <h2>Загрузка команды</h2>
      <div className="team-load__resource-form">
        <select className="team-load__select" value={selectedEmployee} onChange={(event) => setSelectedEmployee(event.target.value)}
        >
          <option value="">Выбери сотрудника</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id
            }>{employee.name} ({employee.role})</option>))}

        </select>
        <select className="team-load__select"
          value={selectedResourceQuarter}
          onChange={(event) => setSelectedResourceQuarter(event.target.value)}
        >
          <option value="Q1 2027">Q1 2027</option>
          <option value="Q2 2027">Q2 2027</option>
          <option value="Q3 2027">Q3 2027</option>
          <option value="Q4 2027">Q4 2027</option>
        </select>

        <input className="team-load__input" type="number"
          placeholder='Количество часов'
          value={resourceHours}
          onChange={(event) => setResourceHours(event.target.value)} />
        <button className="team-load__button" onClick={addResource}>
          Добавить ресурс
        </button>
      </div>
      <div className="team-load__employee-form">
        <input className="team-load__input" placeholder="Введите имя сотрудника" value={newEmployeeName} onChange={(event) => setNewEmployeeName(event.target.value)} />
        <select className="team-load__select"
          value={newEmployeeRole}
          onChange={(event) => setNewEmployeeRole(event.target.value)}>
          <option value="AN">AN</option>
          <option value="BE">BE</option>
          <option value="FE">FE</option>
        </select>
        <button className="team-load__button" onClick={() => {
          if (newEmployeeName.trim() === '') {

            alert("Введите имя")
            return;
          }
          setEmployees([
            ...employees,
            { id: Date.now(), name: newEmployeeName, role: newEmployeeRole, resources: [] }
          ]);
          setNewEmployeeName('')

        }}>Добавить сотрудника</button>
      </div>
      <div className="team-members">
        {employees.map((employee) => {
          const selectedQuarterResource = employee.resources.find(
            (resource) => resource.quarter === selectedResourceQuarter
          );
          const availableHours = selectedQuarterResource
            ? selectedQuarterResource.hours
            : null;

          return (
            <EmployeeItem key={employee.id}


              name={employee.name}
              role={employee.role}
              onDelete={() => deleteEmployee(employee.id)}
              resources={employee.resources}
              availableHours={availableHours}


            />
          )

        })}
      </div>
    </div >

  )
}



export default TeamLoad;