const API_URL = "https://api.unsplash.com/photos?per_page=30";

export const getPhotos = async () => {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
            "Accept-version": "v1",
            "Accept": "application/json"
        }
    });

    const data = await response.json();

    return data;
};
