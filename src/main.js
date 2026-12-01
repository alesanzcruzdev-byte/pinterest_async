import { Header } from "./components/Header/Header";
import { Home } from "./pages/Home/Home";
import { Footer } from "./components/Footer/Footer";


const app = document.querySelector("#app");

app.append(Header(), Home(), Footer());
