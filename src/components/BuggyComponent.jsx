import React from "react";

const BuggyComponent = () => {
  const user = null;
  return <div>{user.name}</div>;
};

export default BuggyComponent;
