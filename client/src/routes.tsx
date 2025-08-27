import React from "react"
import {RootRoute, Route, Router, Outlet} from "@tanstack/react-router"
import {Navbar} from "./Components/export.ts"
import {About, Contact, FAQ, Home, Predictor} from "./Pages/export.ts"

const rootRoute = new RootRoute({
    component: () => (
        <div className="flex flex-col w-full h-screen">
            <Navbar/>
            <Outlet/>
        </div>
    )
})

const homeRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <Home/>
})

const aboutRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/about",
    component: () => <About/>
})

const contactRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/contact",
    component: () => <Contact/>
})

const faqRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/faqs",
    component: () => <FAQ/>
})

const predictorRoute = new Route({
    getParentRoute: () => rootRoute,
    path: "/predict",
    component: () => <Predictor/>
})

const routeTree = rootRoute.addChildren([homeRoute, aboutRoute, contactRoute, faqRoute, predictorRoute]);

export const router = new Router({routeTree});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}