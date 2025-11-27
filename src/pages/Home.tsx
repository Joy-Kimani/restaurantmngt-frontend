import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HomeHero from "../Home/HomeHero";
import MealChoice from "../Home/MealChoice";
import WhatYouGet from "../Home/WhatYouGet";

const Home:React.FC = () => {
    return(
        <>
        <Navbar />
        <HomeHero />
        <MealChoice />
        <WhatYouGet />
        <Footer />
        
        </>
    )
}
export default Home