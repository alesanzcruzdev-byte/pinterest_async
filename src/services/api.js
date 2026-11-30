const API_URL = "https://api.unsplash.com/photos";

export const getPhotos = async () => {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`,
            "Accept-version": "v1"
        }
    });

    const data = await response.json();

    return data;
};
