import { rrss } from '../../data/rrss';
import './Footer.css';

export const Footer = () => {
    const footer = document.createElement("footer");
    const footerContainer = document.createElement("div");

    footer.classList.add("footer");
    footerContainer.classList.add("footer_container");

    for (const rs of rrss) {
        const link = document.createElement("a");
        const icon = document.createElement("img");

        link.href = rs.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", rs.nombre);

        icon.src = rs.logo;
        icon.alt = "";
        icon.classList.add("footer_icon");

        link.appendChild(icon);
        footerContainer.appendChild(link);
    }

    const footerText = document.createElement("p");
    footerText.classList.add("footer_text");
    footerText.textContent = "© 2026 Proyecto Pinterest.";

    footerContainer.appendChild(footerText);
    footer.appendChild(footerContainer);

    return footer;
};