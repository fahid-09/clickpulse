import ClearButton from "../clearbtn/clearbtn";
import styles from "./result.module.css";

type TestResult = {
    duration: string;
    clicks: number;
    cps: number;
    date: string;
};



type ResultHistoryProps = {
    results: TestResult[];
    onClear: () => void;
};

const ResultHistory = ({ results, onClear }: ResultHistoryProps) => {
    console.log(results)
    return (
        <section className={styles.history}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3>Last 10 Results</h3>
                <ClearButton onClear={onClear}/>
                
            </div>


            {results.length === 0 ? (

                <p>No test results yet. Complete a test to see your results.</p>

            ) : (

                <div className={styles.tablewrapper}>

                    <table className={styles.resulttable}>

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Duration</th>
                                <th>Total Clicks</th>
                                <th>CPS Score</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {results.map((result, index) => (
                                <tr key={`${result.date}-${index}`}>
                                    <td>{index + 1}</td>
                                    <td>{result.duration}</td>
                                    <td>{result.clicks}</td>
                                    <td>{result.cps.toFixed(2)}</td>
                                    <td>{result.date}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </section>
    );
};

export default ResultHistory;