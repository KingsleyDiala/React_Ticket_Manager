// Components
import { OffcanvasPlacement } from "./";
import { RegisterStudent as RegisterForm } from "../form";


const RegisterStudent = () => {
  return (
    <OffcanvasPlacement options={[{ name: "New Student", placement: "end" }]}>
      <RegisterForm />
    </OffcanvasPlacement>
  );
}

export default RegisterStudent
