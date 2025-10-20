import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import BookingPage from "../Pages/BookingPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout></MainLayout>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('/data.json')
            },
            {
                path: "/booking-page/:id",
                element: <BookingPage></BookingPage>,
                loader: () => fetch('/data.json')
            }
        ]
    }
])