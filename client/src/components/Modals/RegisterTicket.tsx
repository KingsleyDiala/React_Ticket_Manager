// Components
import { OffcanvasPlacement } from "./";
import { RegisterTicket as RegisterTicketForm } from "../form";

const RegisterTicket = () => {
  return (
    <div>
      <OffcanvasPlacement options={[{ name: "New Ticket", placement: "end" }]}>
        <RegisterTicketForm />
      </OffcanvasPlacement>
    </div>
  );
}

export default RegisterTicket;
