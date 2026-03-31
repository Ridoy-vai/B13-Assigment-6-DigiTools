import { useState } from 'react';
import Navbar from './Components/NavbarSection/Navbar.jsx'
import HeroSection from './Components/HeroSection/HeroSection.jsx';
import Status from './Components/Status-Section/Status.jsx';
import PremiumTools from './Components/PremiumToolsSection/PremiumTools'
import PricingSection from './Components/PricingSection/PricingSection.jsx'
import Steps from './Components/StepsSection/Steps.jsx'
import Workflow from './Components/WorkflowSection/Workflow.jsx'
import Footer from './Components/FooterSection/Footer.jsx'

const getPromice = async () => {
  const res = await fetch("/Products-Data.json");
  return res.json();
}; const resData = getPromice();

function App() {
  const [ActiveTab, setActiveTab] = useState("Product_Tab");
  const [Carts, setCarts] = useState([]);
  const [AddProduct, setAddProduct] = useState("AddProduct_click");

  return (
    <>
      <Navbar Carts={Carts} />
      <HeroSection />
      <Status />
      <PremiumTools resData={resData} ActiveTab={ActiveTab} setActiveTab={setActiveTab} Carts={Carts} setCarts={setCarts} setAddProduct={setAddProduct} AddProduct={AddProduct} />
      <PricingSection />
      <Steps />
      <Workflow />
      <Footer />
    </>
  )
}

export default App
