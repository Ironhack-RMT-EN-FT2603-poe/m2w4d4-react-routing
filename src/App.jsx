import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import HomePage from "./pages/HomePage"

import { Routes, Route, Link } from "react-router-dom"
import NotFoundPage from "./pages/NotFoundPage"
import UserListPage from "./pages/UserListPage"
import UserDetailsPage from "./pages/UserDetailsPage"

import userList from "./data/users.json"

function App() {

  return (
    <>

      <nav>
        <Link to="/">Home</Link>
        <br />
        <Link to="/about">About</Link>
        <br />
        <Link to="/contact-info">Contact Info</Link>
        <br />
        <Link to="/user-list">See all users</Link>
      </nav>

      <Routes>

        {/* here we will have a conditional system for URLS matching the pages to display to the user */}

        <Route path={"/"} element={<HomePage />}/>
        <Route path={"/about"} element={<AboutPage />}/>
        <Route path={"/contact-info"} element={<ContactPage />}/>

        <Route path={"/user-list"} element={<UserListPage userList={userList}/>}/>
        <Route path={"/user/:userId"} element={<UserDetailsPage userList={userList}/>}/>

        <Route path={"*"} element={<NotFoundPage />}/>

      </Routes>

    </>
  )
}

export default App
