import { Link, Route, Routes } from "react-router-dom"
import Game from "./App";
import About from "./about";

const App = () => {
    return(
        <>
        <nav>
            <Link to="/">game</Link>
            <Link to="/about-us">About Us</Link>
            </nav>
            <Routes>
                <Route path="/"element={<Game/>} />
                <Route path="/about-us"element={<About/>} />
                <Route path="*"element={<div>404 page Not Found</div>} />
                </Routes>
                </>
    );
};

export default App;