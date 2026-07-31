import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";
import { Outlet } from "react-router-dom";
import { createContext, useContext, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { Toaster } from "react-hot-toast";
import Header from "./Header";
import type { IStaff } from "./staff/IStaff";

export interface StaffContextType {
  staff: IStaff | undefined;
  setStaff: Dispatch<SetStateAction<IStaff | undefined>>;
}

const StaffContext = createContext<StaffContextType | undefined>(undefined);

export function useStaffContext(): StaffContextType {
  const staffContext = useContext(StaffContext);
  if (staffContext === undefined) throw new Error("context not found");
  return staffContext;
}

function getPersistedStaff(): IStaff | undefined {
  const staffAsJSON = localStorage.getItem("staff");
  if (!staffAsJSON) return undefined;

  try {
    return JSON.parse(staffAsJSON) as IStaff;
  } catch {
    localStorage.removeItem("staff");
    return undefined;
  }
}

function App() {
  const [staff, setStaff] = useState<IStaff | undefined>(getPersistedStaff());

  return (
    <StaffContext.Provider value={{ staff, setStaff }}>
      <Toaster position="top-right" />
      <Header />
      <Outlet />
    </StaffContext.Provider>
  );
}

export default App;
