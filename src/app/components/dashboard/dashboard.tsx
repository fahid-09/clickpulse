
"use client"

import styles from "./dashboard.module.css";
import Mainheading from "../heading";
import { useState, useRef, useEffect } from "react";
import { Mouse, RotateCw } from "lucide-react";
import ResultHistory from "../resultboard/result";
import Howtouse from "../howtouse/howtouse";

type TestResult = {
    duration: string;
    clicks: number;
    cps: number;
    date: string;
};

type BestScores = {
    [key: string]: number;
};

const Dashboard = () => {

    const [time, settime] = useState("1s");
    const [remainingTime, setRemainingTime] = useState(0);
    const [isrunning, setisrunning] = useState(false);
    const [count, setcount] = useState(0);
    const [clickpersecond, setclickpersecond] = useState(0);

    const [bestScores, setBestScores] = useState<BestScores>({});
    const [results, setResults] = useState<TestResult[]>([]);
    const [dataLoaded, setDataLoaded] = useState(false);

    const countRef = useRef(0);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // Load saved data
    useEffect(() => {

        const savedBest = localStorage.getItem("bestScores");
        const savedResults = localStorage.getItem("lastResults");

        if (savedBest) {
            setBestScores(JSON.parse(savedBest));
        }

        if (savedResults) {
            setResults(JSON.parse(savedResults));
        }

        setDataLoaded(true);

    }, []);

    // Save data
    useEffect(() => {

        if (!dataLoaded) return;

        localStorage.setItem("bestScores", JSON.stringify(bestScores));
        localStorage.setItem("lastResults", JSON.stringify(results));

    }, [bestScores, results, dataLoaded]);

    // Clear timer on unmount
    useEffect(() => {

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };

    }, []);

    const clearResults = () => {
    localStorage.removeItem("lastResults");
    setResults([]);
};
   

    const startTest = () => {

        if (isrunning) return;

        const duration = parseInt(time) * 1000;

        setRemainingTime(duration);
        setcount(0);
        countRef.current = 0;
        setclickpersecond(0);
        setisrunning(true);

        const startTime = Date.now();

        timerRef.current = setInterval(() => {

            const elapsed = Date.now() - startTime;
            const remaining = duration - elapsed;

            if (remaining <= 0) {

                if (timerRef.current) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                }

                const finalClicks = countRef.current;
                const finalCPS = Number((finalClicks / (duration / 1000)).toFixed(2));

                setRemainingTime(0);
                setclickpersecond(finalCPS);
                setisrunning(false);

                // Save best score for selected duration
                setBestScores(prev => ({
                    ...prev,
                    [time]: Math.max(prev[time] || 0, finalCPS)
                }));

                // Add result to history
                const newResult: TestResult = {
                    duration: time,
                    clicks: finalClicks,
                    cps: finalCPS,
                    date: new Date().toLocaleString()
                };

                setResults(prev => [newResult, ...prev].slice(0, 10));

                return;
            }

            setRemainingTime(remaining);

            const cps = countRef.current / (elapsed / 1000);

            setclickpersecond(Number(cps.toFixed(2)));

        }, 10);
    };

    // Count clicks
    const handleClick = () => {

        if (!isrunning) return;

        countRef.current += 1;
        setcount(countRef.current);

    };

    // Reset current test
    const resetTest = () => {

        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        setisrunning(false);
        setRemainingTime(0);
        setcount(0);
        countRef.current = 0;
        setclickpersecond(0);

    };

    return (
        <main className={styles.mainboard}>

            <Mainheading />

            <section className={styles.panel}>

                <div className={styles.label}>
                    Select test duration
                </div>

                <div className={styles.times}>

                    {["1s", "5s", "10s", "30s", "60s"].map((duration) => (
                        <button
                            key={duration}
                            className={`${styles.time} ${time === duration ? styles.active : ""}`}
                            onClick={() => settime(duration)}
                            disabled={isrunning}
                        >
                            {duration}
                        </button>
                    ))}

                </div>

                {!isrunning ? (

                    <button
                        className={styles.arena}
                        onClick={startTest}
                    >
                        <span className={styles.mouse}>
                            <Mouse size={24} strokeWidth={2} />
                        </span>

                        <strong>Click to Start</strong>

                        <small>
                            Click anywhere in this area to begin
                        </small>

                    </button>

                ) : (

                    <button
                        className={styles.arena}
                        onClick={handleClick}
                    >
                        <span className={styles.mouse}>
                            <Mouse size={24} strokeWidth={2} />
                        </span>

                        <strong>Keep Clicking</strong>

                        <small>
                            Test in Progress
                        </small>
                    </button>

                )}

                <div className={styles.resultsection}>

                    <div className={styles.stat}>
                        <b>{clickpersecond.toFixed(2)}</b>
                        <span>CPS Score</span>
                    </div>

                    <div className={styles.stat}>
                        <b>{count}</b>
                        <span>Total Clicks</span>
                    </div>

                    <div className={styles.stat}>
                        <b>{(remainingTime / 1000).toFixed(2)}s</b>
                        <span>Seconds Left</span>
                    </div>

                </div>

                <div className={styles.actions}>

                    <button
                        className={styles.resetbtn}
                        onClick={resetTest}
                    >
                        <RotateCw size={15} />
                        Reset Test
                    </button>

                    <span>
                        Best at this duration:{" "}
                        <strong>
                            {(bestScores[time] || 0).toFixed(2)} CPS
                        </strong>
                    </span>

                </div>

            </section>

            {/* Last 10 Results */}

           <ResultHistory results={results} onClear={clearResults}/>

           <Howtouse/>

        </main>
    );
};

export default Dashboard;
