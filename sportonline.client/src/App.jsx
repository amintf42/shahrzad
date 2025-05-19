import React, { useEffect, useState } from "react";
import axios from "axios";
import AppSportOnline from "./AppSportOnline";
import AppTicket from "./AppTicket";

function App() {
  const [condition, setCondition] = useState(null);

  useEffect(() => {
    axios
      .get("url gozashte she")
      .then((response) => {
        setCondition(response.data.condition);
      })
      .catch((error) => {
        console.error("Error fetching condition:", error);
      });
  }, []);

  if (condition === null) {
    return <div>در حال بارگذاری...</div>;
  }

  return <div>{condition ? <AppSportOnline /> : <AppTicket />}</div>;
}

export default App;
