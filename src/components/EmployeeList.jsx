import EmployeeListItem from "./EmployeeListItems.jsx";

export default function EmployeeList({ empList, setCurrent }) {
  // filter return
  let filteredList = empList.filter((emp) => {
    return emp.jobTitle !== "";
  });

  // Returns value for everyvalue in array in new array
  let employeeList = filteredList.map((person, i) => {
    return (
      <EmployeeListItem {...person} setCurrent={setCurrent} person={person} />
    );
  });

  return <ul>{employeeList}</ul>;
}
