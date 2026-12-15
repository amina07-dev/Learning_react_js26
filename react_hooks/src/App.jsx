import BooleanExample from "./components/BooleanExample";
import BooleanLightDarkMode from "./components/BooleanLightDarkMode";
import ConditionalStatment from "./components/ConditionalStatment";
import ControlledComponentState from "./components/ControlledComponentState";
import DisplayListArry from "./components/DisplayListArry";
import InputState from "./components/InputState";
import NumberExample from "./components/NumberExample";
import SearchInput from "./components/SearchInput";
import StringExample from "./components/StringExample";
import StudentDetails from "./components/StudentDetails";
import UncontrolledComponentState from "./components/UncontrolledComponentState";
import UseEffectApiFetch from "./components/UseEffectApiFetch";
import UseEffectDependancyArry from "./components/UseEffectDependancyArry";
import UseEffectDigitalClock from "./components/UseEffectDigitalClock";
import UseEffectExample from "./components/UseEffectExample";
import UseEffectStopwatch from "./components/UseEffectStopwatch";

function App() {
  //What is useStae in React?
  //Ans : useState is a React hook used to manage state(data) insdie a functional component.

  // When the state value changed, React Automatticaaly re-renders the componet and updates UI

  //syntax : const [state, setState] = useState(initiaalValue);

  //state : Stores Current Value
  //setState : Updated tha state value
  //initilize : Initial value of the state

  return (
    <>
      {/* <NumberExample/> */}
      {/* <StringExample/> */}
      {/* <BooleanExample/> */}
      {/* <DisplayListArry/> */}

      {/* <DisplayListArry/> */}
      {/* <StudentDetails/> */}
      {/* <InputState /> */}
      {/* <SearchInput/> */}
      {/* <BooleanLightDarkMode/> */}
      {/* <UseEffectExample /> */}
      {/* <UseEffectDependancyArry/> */}
      {/* <UseEffectDigitalClock/> */}
      {/* <UseEffectApiFetch/> */}
      {/* <UseEffectStopwatch/> */}

      {/* <ControlledComponentState /> */}
      {/* <UncontrolledComponentState/> */}
      <ConditionalStatment/>
    </>
  );
}

export default App;
