import "./Home.css";
import { Card } from "../../components/Card/Card";
import { getPhotos } from "../../services/api";
import upload from "../../assets/upload.png";


export const Home = () => {
    const main = document.createElement("main");

    main.classList.add("cards_container");

    getPhotos().then((data) => {


        data.forEach((foto) => {
            const fecha = new Date(foto.created_at);

            const fechaFormateada = fecha.toLocaleDateString("es-Es", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                timeZone: "UTC"
            });
            
            const card = Card({
                path: foto.urls.small,
                pathAvatar: foto.user.profile_image.medium,
                textName: foto.user.first_name,
                textDate: fechaFormateada,
                iconUpload: upload
            });

            main.append(card);
        });


    })

    return main;
}