import React, { useEffect, useState } from "react";

const UseEffectDigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => {
      clearInterval(clock);
    };
  }, []);

  return (
    <div>
      <h1>Digital clock</h1>
      <h3>{time.toLocaleTimeString()}</h3>
      <hr />
      <h4>{time.toDateString()}</h4>
    </div>
  );
};

export default UseEffectDigitalClock;
