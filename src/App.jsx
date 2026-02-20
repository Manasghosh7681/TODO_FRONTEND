import Forms from "./Component/Forms/Form"
import Routing from "./Component/Routes/Route"
import { AuthContextProvider } from "./Component/Context"
function App() {
  return(
    <>
  <AuthContextProvider>
      <Routing/>
  </AuthContextProvider>
    </>
  )
}

export default App
