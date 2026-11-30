import { Header } from "./components/Header/Header";
import { Home } from "./pages/Home/Home";


const app = document.querySelector("#app");

app.append(Header());

Home();