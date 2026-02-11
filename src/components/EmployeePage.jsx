import Header from "./Header";

export default function EmployeePage({
  firstName,
  lastName,
  jobTitle,
  mobileNum,
}) {
  let style = { display: "flex", flexDirection: "column", textAlign: "center" };
  return (
    <div style={style}>
      <Header>Employee</Header>
      {firstName ? (
        <>
          <h1>
            {firstName} {lastName}
          </h1>
          <h3>{jobTitle}</h3>
          <p>{mobileNum}</p>
        </>
      ) : (
        <h2>No Employee Selected</h2>
      )}
    </div>
  );
}
