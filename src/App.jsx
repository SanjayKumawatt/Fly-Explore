import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
// import About from './Pages/About'
import AboutPage from './Pages/About'
import TourByDurationPage from './Components/TourByDurationPage'
import GoldenTriangleTourPage from './Pages/GoldenTriangleTourPage'
import RajasthanTourPage from './Pages/RajasthanTourPage'
import ContactPage from './Pages/ContactPage'
import DestinationPage from './Pages/DestinationPage'
// import BookingPage from '../../Dream Miles/src/Components/BookingPage'
import TourPackagePage from './Pages/TourPackagePage'
import OneToThreeDayTours from './Pages/OneToThreeDayTours'
import FourToSevenDayTours from './Pages/FourToSevenDays'
import EightToFourteenDayTours from './Pages/EighteenDays'
import FifteenPlusDayTours from './Pages/FifteenPlusDayTours'
import BookingPage from './Pages/BookingPage'
import ProductPage from './Pages/ProductPage'
import TechnologyPage from './Pages/TechnologyPage'
import RoadmapPage from './Pages/RoadmapPage'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        
        {
          path: "/product",
          element: <ProductPage />
        },
        {
          path: "/technology",
          element: <TechnologyPage />
        },
        {
          path: "/roadmap",
          element: <RoadmapPage />
        },

        
        {
          path: "/about",
          element: <AboutPage />
        },
        {
          path: "/tour-by-duration",
          element: <TourByDurationPage />
        },
        {
          path: "/golden-triangle",
          element: <GoldenTriangleTourPage />
        },
        {
          path: "/golden-triangle",
          element: <GoldenTriangleTourPage />
        },
        {
          path: "/rajasthan-tour",
          element: <RajasthanTourPage />
        },
        {
          path: "/contact",
          element: <ContactPage />
        },
        
        {
          path: "/destination/:slug",
          element: <DestinationPage />
        },
        {
          path: "/book-now/:slug",
          element: <BookingPage />
        },
        {
          path: "/tour/:slug",
          element: <TourPackagePage />
        },
        {
          path: "/tours/duration/1-3-days",
          element: <OneToThreeDayTours />
        },
        {
          path: "/tours/duration/4-7-days",
          element: <FourToSevenDayTours />
        },
        {
          path: "/tours/duration/8-14-days",
          element: <EightToFourteenDayTours />
        },
        {
          path: "/tours/duration/15-plus-days",
          element: <FifteenPlusDayTours />
        },
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App