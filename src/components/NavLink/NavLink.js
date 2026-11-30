import './NavLink.css'

export const NavLink = ({ path, text, active, className }) => {
    const li = document.createElement("li");
    const a = document.createElement("a");

    if (className) {
        li.classList.add(className);
    }

    if (active) {
        li.classList.add("active");
        a.setAttribute("aria-current", "page");
    }

    li.classList.add("nav_link");
    a.href = path;
    a.textContent = text;


    li.appendChild(a);

    return li;
}