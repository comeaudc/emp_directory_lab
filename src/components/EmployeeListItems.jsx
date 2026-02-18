import { useContext } from "react";
import { EmployeeContext } from "../context/AppContext.jsx";

export default function EmployeeListItem({ firstName, lastName, person }) {
  // Desctructuring of setCurrent from context
  const { setCurrent } = useContext(EmployeeContext);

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
