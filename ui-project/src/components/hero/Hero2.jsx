// import React from 'react'
// import Hero1 from "./Hero1";
import img1 from "../../assets/images/img1.avif";
import img2 from "../../assets/images/img2.avif";
import img3 from "../../assets/images/img-3.avif";
import Card from "../Card";

const Hero2 = () => {
  return (
    <div className="flex p-4 gap-5 justify-around w-[90%]">
      <Card
        img={img1}
        alt="a small deck with mountains visible far ahead"
        content="prime customers, that have access to bank credit and are satisfied with the current product."
        number="1"
        btn="hello"
        btnText="satisfied"
        className="bg-green-400"
      />
      <Card
        img={img3}
        number="2"
        content="prime customers, that have access to bank credit and are not satisfied with the current product."
        btnText="undeserved"
        btnColor="blue-700"
      />
      <Card
        img={img2}
        number="3"
        content="Customers from near-prime and sub-prime segments with no access to bank credit"
        btnText="underbanked"
        btnColor="green-100"
      />
    </div>
  );
};

export default Hero2;
