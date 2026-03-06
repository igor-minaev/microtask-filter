import './App.css'
import {useState} from "react";
import {MoneyType, NewComponent} from "./NewComponent.tsx";

export type FilterType = 'all' | 'dollar' | 'ruble'

function App() {
    const [money, setMoney] = useState<Array<MoneyType>>([
        {banknots: 'Dollars', value: 100, number: ' a1234567890'},
        {banknots: 'Dollars', value: 50, number: ' z1234567890'},
        {banknots: 'RUBLS', value: 100, number: ' w1234567890'},
        {banknots: 'Dollars', value: 100, number: ' e1234567890'},
        {banknots: 'Dollars', value: 50, number: ' c1234567890'},
        {banknots: 'RUBLS', value: 100, number: ' r1234567890'},
        {banknots: 'Dollars', value: 50, number: ' x1234567890'},
        {banknots: 'RUBLS', value: 50, number: ' v1234567890'},
    ])

    const [filter, setFilter] = useState<FilterType>("all")
    let currentMoney = money
    if (filter === "ruble") {
        currentMoney = money.filter(filteredMoney => filteredMoney.banknots === "RUBLS")
    }
    if (filter === "dollar") {
        currentMoney = money.filter(filteredMoney => filteredMoney.banknots === "Dollars")
    }

    const onClickFilterHandler = (nameButton: FilterType) => {
        setFilter(nameButton)
    }
    return (
        <NewComponent currentMoney={currentMoney} onClickFilterHandler={onClickFilterHandler}/>
    )
}

export default App
