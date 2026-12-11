import { createBrowserRouter } from "react-router";
import Login from '../features/auth/pages/Login';
import Register from '../features/auth/pages/Register';
import Home from '../components/Home';
import CreateLead from "../features/leads/pages/CreateLead";
import AllLeads from "../features/leads/pages/AllLeads";
import Enter from "../components/Enter";
import MainLayout from "../components/MainLayout";
import EditLead from "../features/leads/pages/EditLead";
import Logout from "../features/auth/pages/Logout";

export const routes = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/enter",
        element: <Enter />
      },
      {
        path: "/api/auth/login",
        element: <Login />
      },
      {
        path: "/api/auth/logout",
        element: <Logout/>
      },
      {
        path: "/api/auth/register",
        element: <Register />
      },
      {
        path: "/api/lead/newLead",
        element: <CreateLead />
      },
      {
        path: "/api/lead/allLeads",
        element: <AllLeads />
      },
      {
        path: "/api/lead/update/:id",
        element: <EditLead/>
      }
    ]
  }
]);