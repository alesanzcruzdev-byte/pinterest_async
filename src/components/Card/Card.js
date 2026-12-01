import './Card.css';

export const Card = ({ path, pathAvatar, textName, textDate, iconUpload }) => {

    const apiImgContainer = document.createElement("div");
    const cardImage = document.createElement("img");
    const cardAvatar = document.createElement("img");
    const cardName = document.createElement("p");
    const cardDate = document.createElement("p");
    const cardUpload = document.createElement("img");

    apiImgContainer.classList.add("card");
    cardImage.classList.add("card_image");
    cardAvatar.classList.add("card_avatar");
    cardName.classList.add("card_name");
    cardDate.classList.add("card_date");
    cardUpload.classList.add("card_upload");

    cardImage.src = path;
    cardAvatar.src = pathAvatar;
    cardName.textContent = textName;
    cardDate.textContent = textDate;
    cardUpload.src = iconUpload;

    const cardImgAvatar = document.createElement("div");
    cardImgAvatar.append(cardImage, cardAvatar);
    cardImgAvatar.classList.add("card_imgavatar")

    const dateContainer = document.createElement("div");
    dateContainer.classList.add("date_container");
    dateContainer.append(cardUpload, cardDate);

    apiImgContainer.append(cardImgAvatar, cardName, dateContainer);

    return apiImgContainer;
}