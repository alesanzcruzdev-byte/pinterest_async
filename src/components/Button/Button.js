import './Button.css';

export const Button = ({ text, onClick = () => { }, variant, disabled = false, className }) => {
    const button = document.createElement("button");

    button.classList.add("common_button", variant);
    button.textContent = text;
    button.disabled = disabled;

    if (className) {
        button.classList.add(className);
    }

    button.addEventListener('click', onClick);

    return button;
};