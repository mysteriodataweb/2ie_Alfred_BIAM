import Img from "next/image"

interface Logoprops {
   // src : string,
    width: number,
    height: number
}

const Logo = () => {
    return (
        <Img
            src="https://www.2ie-edu.org/wp-content/uploads/2023/06/2iE-LOGO-1-1000x425.png"
            alt="Logo"
            className="w-96 h-auto mt-10 rounded-lg shadow-md"
        />
    )
}

export default Logo

