import React from "react";
import './App.css'
import Header from "./Component/header";
import { Outlet, useLocation } from "react-router-dom";
import Hero from "./Component/Hero";


function App() {
  const location = useLocation();

  const hideHeroRoutes = ["/post", "/login", "/SignUp","/CreatePost"];
  const shouldHideHero = hideHeroRoutes.some((route) => location.pathname.startsWith(route));

  return (
    <>
      <Header />
      <Outlet />
      {!shouldHideHero && <Hero />}
    </>
  )
}

export default App;