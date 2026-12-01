import { navLinks } from '../../data/navLinks';
import { NavLink } from '../NavLink/NavLink';
import { Button } from '../Button/Button';
import logoImg from '../../assets/logo.png';
import chatImg from '../../assets/chat.png';
import campanaImg from '../../assets/campana.png';
import './Header.css';

export const Header = () => {
    const header = document.createElement("header");

    //Logo
    const logo = document.createElement("img");
    logo.src = logoImg;
    logo.alt = "Logo de la web Pinterest";
    logo.classList.add("logo");

    //Navegación 
    const nav = document.createElement("nav");
    const ul = document.createElement("ul");

    navLinks.forEach(navLink => {
        ul.append(NavLink(navLink));
    });
    nav.append(ul);

    //Buscador: aquí he envuelto el input y la lupa dentro de un div para darle la misma apariencia que en el proyecto de ejemplo
    const searchContainer = document.createElement("div");
    searchContainer.classList.add("search_container");

    const searchIcon = document.createElement("span");
    searchIcon.classList.add("search_icon");
    searchIcon.textContent = "🔎";

    const search = document.createElement("input");
    search.classList.add("search");
    search.type = "search";
    search.placeholder = "Encuentrta ideas, personas y mucho más";
    search.setAttribute("aria-label", "Buscar");

    searchContainer.append(searchIcon, search);


    //Iconos: notificación y chat + botón de perfil
    const iconContainer = document.createElement("div");
    iconContainer.classList.add("icon_container");

    const campana = document.createElement("img");
    campana.src = campanaImg;
    campana.classList.add("icon_img");

    const chat = document.createElement("img");
    chat.src = chatImg;
    chat.classList.add("icon_img")

    const buttonProfile = Button({ text: "D", onClick: () => alert("Botón presionado"), variant: "button_profile" });
    buttonProfile.classList.add("button_profile");

    iconContainer.append(campana, chat, buttonProfile);



    header.append(logo, nav, searchContainer, iconContainer);

    return header;
};