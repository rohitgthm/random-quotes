import React, { useEffect, useState } from "react";

import { data } from "./data";
import Heading from "./Heading";
import Quotes from "./Quotes";
import Button from "./Button";

const RandomQuote = () => {
  const [quotesData] = useState(data);
  const [randomIndex, setRandomIndex] = useState(1);
  const [feedback, setFeedBack] = useState(false);

  const currentQuote = quotesData?.[randomIndex];

  const loadData = () => {
    if (!quotesData || quotesData.length === 0) return;
    const random = Math.floor(Math.random() * quotesData.length);
    setRandomIndex(random);
    setFeedBack();
  };

  const copyQuotes = async () => {
    await window.navigator.clipboard.writeText(currentQuote?.text);
    setFeedBack(!feedback);
  };

  return (
    <div className="w-screen h-full p-5 mt-20 flex flex-col justify-center items-center">
      <Heading copyQuotes={copyQuotes} feedback={feedback} />
      <Quotes currentQuote={currentQuote} />
      <Button loadData={loadData} />
    </div>
  );
};

export default RandomQuote;
