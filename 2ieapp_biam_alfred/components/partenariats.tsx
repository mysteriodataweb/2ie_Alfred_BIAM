import styles from "./CardGallery.module.css";

const images = [
    "https://tse2.mm.bing.net/th/id/OIP.M5gbxBO0HGY-p56KsaT0gAHaDu?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/R.78bd8c7fd850aaf69b021dc1e1f3addc?rik=A8e0FvUIZrk3WA&pid=ImgRaw&r=0",
    "https://th.bing.com/th/id/R.9e309d59cd52c1d8c9e05d4ff37390ad?rik=TOQiHO0VcKz1lA&pid=ImgRaw&r=0",
    "https://tse2.mm.bing.net/th/id/OIP.ynb1xUtjYU0oOHOJa_Xs_wHaGl?rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse4.mm.bing.net/th/id/OIP.kzvLOR9__Y4HN8PeGRAdfAHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
];

export default function Partenariats() {
    return (
        <div className={styles.container}>
            <div className={styles.cardBody}>
                {images.map((src, index) => (
                    <div key={index} className={styles.card}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt={`Card ${index + 1}`} />
                    </div>
                ))}
            </div>
        </div>
    );
}