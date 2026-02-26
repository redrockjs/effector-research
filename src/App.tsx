import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import { router } from "./config/router";
import { Layout } from "./components/layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {router.map(({ path, element }) => (
            <Route path={path} element={element} />
          ))}
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
