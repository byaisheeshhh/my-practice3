import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
return <p>Welcome to my web app chuchu 😻</p>;
}

function About() {
return <p>This web app demonstrates chuchu 👌.</p>;
}

function Contact() {
return <p>Contact us at my gmail acc☎️: riveraailyn200@gmail.com</p>;
}

function App() {
return (
<BrowserRouter>
<div className="app">
<nav className="navbar">
<h1 className="logo">ChuchuApp </h1>
<div className="nav-links">
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to="/contact">Contact</Link>
</div>
</nav>

<div className="content">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</div>
</div>
</BrowserRouter>
);
}

export default App;