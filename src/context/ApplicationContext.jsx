
import { createContext, useContext, useState } from "react";

const ApplicationContext = createContext(null);

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      status: "Applied",
      date: "2026-12-20",
    },
    {
      id: 2,
      company: "Amazon",
      role: "React Developer",
      status: "Interview",
      date: "2026-12-19",
    },
    {
      id: 3,
      company: "Infosys",
      role: "Java Developer",
      status: "Offer",
      date: "2026-12-18",
    },
  ]);

  return (
    <ApplicationContext.Provider
      value={{ applications, setApplications }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}

export function useApplications() {
  const context = useContext(ApplicationContext);

  if (!context) {
    throw new Error(
      "useApplications must be used inside ApplicationProvider"
    );
  }

  return context;
}
