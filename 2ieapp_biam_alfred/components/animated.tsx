import { useEffect, useRef } from "react";

const images = [
    "https://tse4.mm.bing.net/th/id/OIP.1Qj9hrUVUr2XX-5M6Hg5OQHaEK?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://haima.tech/app/uploads/2023/07/genie_electrique_02.jpg",
    "https://tse3.mm.bing.net/th/id/OIP.9tSBfiPc5AGTm-gh1iKwGQHaDk?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse1.mm.bing.net/th/id/OIP.cab4qdo4i46UMsjpb7CYggHaE7?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://tse3.mm.bing.net/th/id/OIP.Ad_ajkvZUaF8YCpMHn5ehwHaE8?cb=defcache2&defcache=1&rs=1&pid=ImgDetMain&o=7&rm=3",
    // "https://4kwallpapers.com/images/walls/thumbs_2t/20031.jpg",
    // "https://4kwallpapers.com/images/walls/thumbs_2t/18785.jpg",
    // "https://4kwallpapers.com/images/walls/thumbs_2t/17605.png",
    // "https://4kwallpapers.com/images/walls/thumbs_2t/25015.jpg",
];

const ITEM_WIDTH = 250;
const ANIMATION_DURATION = 30; // seconds
const TOTAL_ITEMS = images.length;

const styles = `
  @keyframes scrollleft {
    to {
      left: -${ITEM_WIDTH}px;
    }
  }

  .scrolling-banner {
    width: 100%;
    max-width: 1100px;
    position: relative;
    height: 180px;
    overflow: hidden;
    mask-image: linear-gradient(
      to right,
      rgba(0,0,0,0),
      rgba(0,0,0,1) 20%,
      rgba(0,0,0,1) 80%,
      rgba(0,0,0,0)
    );
    -webkit-mask-image: linear-gradient(
      to right,
      rgba(0,0,0,0),
      rgba(0,0,0,1) 20%,
      rgba(0,0,0,1) 80%,
      rgba(0,0,0,0)
    );
  }

  .scrolling-banner__item {
    width: ${ITEM_WIDTH}px;
    height: 100%;
    background-color: #0f172a;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.3);
    position: absolute;
    overflow: hidden;
    left: max(calc(${ITEM_WIDTH}px * ${TOTAL_ITEMS}), 100%);
    animation-name: scrollleft;
    animation-duration: ${ANIMATION_DURATION}s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }

  .scrolling-banner__item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export default function ScrollingBanner() {
    const styleRef = useRef(null);

    useEffect(() => {
        if (!document.getElementById("scrolling-banner-styles")) {
            const styleTag = document.createElement("style");
            styleTag.id = "scrolling-banner-styles";
            styleTag.textContent = styles;
            document.head.appendChild(styleTag);
            styleRef.current = styleTag;
        }
        return () => {
            styleRef.current?.remove();
        };
    }, []);

    return (
        <div className="scrolling-banner">
            {images.map((src, index) => {
                const itemNumber = index + 1;
                const delay =
                    (ANIMATION_DURATION / TOTAL_ITEMS) * (TOTAL_ITEMS - itemNumber) * -1;

                return (
                    <div
                        key={index}
                        className="scrolling-banner__item"
                        style={{ animationDelay: `${delay}s` }}
                    >
                        <img src={src} alt={`slide-${itemNumber}`} />
                    </div>
                );
            })}
        </div>
    );
}
