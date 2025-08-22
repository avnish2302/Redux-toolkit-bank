import { useSelector } from "react-redux";
import AccountOperations from "../features/accounts/AccountOperations";
import BalanceDisplay from "../features/accounts/BalanceDisplay";
import CreateCustomer from "../features/customers/CreateCustomer";
import Customer from "../features/customers/Customer";

function App() {
  const fullName = useSelector((store) => store.customer.fullName);
  const nationalId = useSelector((store) => store.customer.nationalID);

  return (
    <div>
      <h1>The React-Redux Bank</h1>
      {!fullName || !nationalId ? (
        <CreateCustomer />
      ) : (
        <>
          <Customer />
          <AccountOperations />
          <BalanceDisplay />
        </>
      )}
    </div>
  );
}

export default App;
