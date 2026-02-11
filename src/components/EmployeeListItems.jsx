export default function EmployeeListItem({
  firstName,
  lastName,
  setCurrent,
  person,
}) {
  return (
    <li
      onClick={() => {
        setCurrent(person);
      }}
    >
      {firstName} {lastName}
    </li>
  );
}
