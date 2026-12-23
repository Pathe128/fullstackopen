import { useState } from "react";

type ButtonProps = {
    onClick: () => void
    text: string
}

const Button = (props: ButtonProps) => {
    return (
        <button onClick={props.onClick}>
            {props.text}
        </button>
    )
}

type StatisticsProps = {
    good: number
    neutral: number
    bad: number
}

const Statistics = (props: StatisticsProps) => {
    const statistics = props.good + props.neutral + props.bad

    if (statistics === 0) {
        return <p>No feedback given</p>
    }

    return (
        <table>
            <tbody>
                <StatisticLine text="good" value={props.good} />
                <StatisticLine text="neutral" value={props.neutral} />
                <StatisticLine text="bad" value={props.bad} />
                <StatisticLine text="all" value={statistics} />
                <StatisticLine
                    text="average"
                    value={(props.good - props.bad) / statistics}
                />
                <StatisticLine
                    text="percent"
                    value={(props.good / statistics) * 100}
                />
            </tbody>
        </table>
    )
}

type StatisticLineProps = {
    text: string
    value: number
}

const StatisticLine = (props: StatisticLineProps) => {
    return (
        <tr>
            <td>{props.text}</td>
            <td>{props.value}</td>
        </tr>
    )
}

const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const goodFeed = () => {
        setGood(good + 1)
    }

    const neutralFeed = () => {
        setNeutral(neutral + 1)
    }

    const badFeed = () => {
        setBad(bad + 1)
    }

    return (
        <div>
            <h1>Give feedback</h1>

            <Button onClick={goodFeed} text="good" />
            <Button onClick={neutralFeed} text="neutral" />
            <Button onClick={badFeed} text="bad" />

            <h1>Statistics</h1>
            <Statistics
                good={good}
                neutral={neutral}
                bad={bad}
            />
        </div>
    )
}

export default App
