import AxiosCRUD from "./components/AxiosCRUD";
import AxiosExample from "./components/AxiosExample";
import AxiosPost from "./components/AxiosPost";
import SessionDemo from "./components/SessionDemo";
import SessionLoginLogout from "./components/SessionLoginLogout";
import TodoLocalStorage from "./components/TodoLocalStorage";

function App() {
  return (
    <>
      <h1>Welcome to Js</h1>
      {/* <AxiosExample/> */}
      {/* <AxiosPost/> */}
      {/* <AxiosCRUD /> */}
      <TodoLocalStorage />
      <SessionDemo />
      <SessionLoginLogout/>
    </>
  );
}

export default App;
