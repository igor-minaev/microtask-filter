import {FilterType} from "./App.tsx";
import Button from "./components/Button.tsx";

export type MoneyType = {
    banknots: "Dollars" | "RUBLS"
    value: number
    number: string
}
type NewComponentType = {
    currentMoney: Array<MoneyType>
    onClickFilterHandler: (filter: FilterType) => void

}
export const NewComponent = (props: NewComponentType) => {
    return (
        <div>
            <ul>
                {props.currentMoney.map((m, index) => (
                        <li key={index}>
                            <span>{m.banknots}</span>
                            <span>{m.value}</span>
                            <span>{m.number}</span>
                        </li>
                    )
                )}
            </ul>
            <div style={{marginLeft: "50px"}}>
                <Button name="All" callBack={() => props.onClickFilterHandler("all")}/>
                <Button name="RUBLS" callBack={() => props.onClickFilterHandler("ruble")}/>
                <Button name="Dollars" callBack={() => props.onClickFilterHandler("dollar")}/>
            </div>
        </div>
    );
};

