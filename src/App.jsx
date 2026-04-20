import { useState } from "react";
import Banner from "./component/Banner";
import Cart from "./component/Cart";
import Footer from "./component/Footer";
import Models from "./component/Models";
import NavBar from "./component/NavBar";
import GetStarted from "./component/GetStarted";
import Transparent from "./component/Transparent";
import Rating from "./component/Rating";
import TransformSection from "./component/TransformSection"

import { ToastContainer } from 'react-toastify'

const getModels = async () => {
  const res = await fetch("/models.json");
  return res.json();
};

const modelPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("model");
  const [carts, setCarts] = useState([])



  return (
    <>
      <NavBar carts={carts} setActiveTab={setActiveTab} />

      <Banner />

      <Rating />

    <div>
  <div style={{ background: '#ffffff', padding: '48px 32px', textAlign: 'center', fontFamily: 'sans-serif' }}>
    <h1 style={{ color: '#111111', fontSize: '2.4rem', fontWeight: 800, margin: '0 0 16px', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
      Premium Digital Tools
    </h1>
    <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: 1.7, maxWidth: '360px', margin: '0 auto 24px' }}>
      Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
    </p>
    <div className="tabs tabs-box justify-center bg-transparent gap-2">
      <input
        type="radio"
        name="my_tabs_1"
        className="tab rounded-full w-40 checked:!bg-[#7C3AED] checked:!text-white border-none text-gray-500 transition-all duration-300"
        aria-label="Products"
        onClick={() => setActiveTab("model")}
        defaultChecked
      />
      <input
        type="radio"
        name="my_tabs_1"
        className="tab rounded-full w-40 checked:!bg-[#7C3AED] checked:!text-white border-none text-gray-500 transition-all duration-300"
        aria-label={`Cart (${carts.length})`}
        onClick={() => setActiveTab("cart")}
      />
    </div>
  </div>

  <div style={{ background: '#ffffff', minHeight: '100vh', padding: '48px 32px' }}>
    {activeTab === "model" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts} />}
    {activeTab === "cart" && <Cart carts={carts} setCarts={setCarts} />}
  </div>
</div>

      <GetStarted />
      <Transparent />
      <TransformSection />
      <Footer />

      <ToastContainer />
    </>
  );
}

export default App;


