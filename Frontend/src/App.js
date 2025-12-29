import { Provider } from "react-redux";

import Index from "./routes/index.js";
import store from "../src/store/store.js";

function App() {
  return (
    <Provider store={store}>
      <Index></Index>
    </Provider>
     
  );
}

export default App;