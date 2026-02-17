import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from './page/home/HomePage';
import AboutPage from './page/about/AboutPage';
import LoginPage from './page/auth/LoginPage';
import RegisterPage from './page/auth/RegisterPage';
import NotFoundPage from './page/notfound/404';
import MainLayout from './componet/layouot/MainLayout';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
