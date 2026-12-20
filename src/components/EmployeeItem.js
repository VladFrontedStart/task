
function EmployeeItem({ name, role, onDelete, resources, availableHours }) {
  return (
    <div className="employee">
      <h2 className="employee__name">{name}</h2>
      <p className="employee__role">{role}</p>
      <div className="employee__resources">
        {resources.map((resource) => (
          <p key={resource.quarter}>
            {resource.quarter} — {resource.hours} часов
          </p>
        ))}
      </div>
      <p className="employee__available">Доступный ресурс: {availableHours}
      </p>
      <button className="employee__delete" onClick={onDelete}>
Удалить
      </button>

    </div>
  );
}






export default EmployeeItem