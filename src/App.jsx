import "./App.css";
import HomePage from "./components/HomePage.jsx";
import EmployeePage from "./components/EmployeePage.jsx";
import employeeList from "./utlities/empData.js";
import { useState } from "react";

function App() {
  const [current, setCurrent] = useState(null);
  return (
    <>
      <HomePage empList={employeeList} setCurrent={setCurrent} />
      <EmployeePage {...current} />
    </>
  );
}

export default App;
