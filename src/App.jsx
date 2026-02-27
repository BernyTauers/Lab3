import { CallbackHook } from "./components/callback/CallbackHook";
import { Focus } from "./components/ui/Focus";
import { SimpleForm } from "./components/forms/SimpleForm";
import { Lab3Form } from "./components/forms/Lab3Form";

export const App = () => {
  return (
    <div className="container mt-3">
      <Lab3Form />
      <hr />
      <SimpleForm />
      <hr />
      <Focus />
      <hr />
      <CallbackHook />
    </div>
  );
};
