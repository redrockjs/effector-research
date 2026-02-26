import { Home } from "../pages/home";
import { SimpleForm } from "../pages/simple-form";
import { TodoList } from "../pages/todo-list";

export const router = [
  { path: "/", element: <Home />, name: "Home" },
  { path: "/simple-form", element: <SimpleForm />, name: "Simple Form" },
  { path: "/todo-list", element: <TodoList />, name: "Todo list" },
];
