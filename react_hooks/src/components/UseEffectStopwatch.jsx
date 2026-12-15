import React, { useEffect, useState } from "react";

const UseEffectStopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0",
    );
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="container mt-5">
      <div className="card text-center ">
        <div className="card-body">
          <h1 className="card-title mb-3">Stopwatch</h1>
          <h2 >
            {formatTime(seconds)}
          </h2>

          <div className="d-flex justify-content-center gap-2">
            <button className="btn btn-success"
              onClick={() => setIsRunning(true)}
              disabled={isRunning}
            >
              Start
            </button>
            <button
              className="btn btn-warning"
              onClick={() => setIsRunning(false)}
              disabled={!isRunning}
            >
              Stop
            </button>
            <button
              className="btn btn-danger"
              onClick={handleReset}
              disabled={seconds === 0 && !isRunning}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UseEffectStopwatch;
