import Navbar from "./components/Common/Navbar";
import "./App.css";
import Banner from "./components/Common/Banner";
import Footer from "./components/Common/Footer";
import Bids from "./components/Bids/Bids";
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Bids></Bids>
      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
