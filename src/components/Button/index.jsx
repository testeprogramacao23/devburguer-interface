import { Containerbutton } from "./styles";


export function Button({children, ...props }) {
    return <Containerbutton {...props}>{children}</Containerbutton>
}