
import { createContext, useContext, useEffect, useState } from "react";

const ApplicationContext = createContext(null);

const initialApplications = [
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
];

const STORAGE_KEY = "careertrack_applications";

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    try {
      const savedApplications = localStorage.getItem(STORAGE_KEY);

      return savedApplications
        ? JSON.parse(savedApplications)
        : initialApplications;
    } catch (error) {
      console.error("Unable to load applications:", error);
      return initialApplications;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(applications)
      );
    } catch (error) {
      console.error("Unable to save applications:", error);
    }
  }, [applications]);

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
