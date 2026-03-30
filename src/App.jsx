import HeadingOne from "./components/HeadingOne";
import HeadingTwo from "./components/HeadingTwo";
import HeadingTwoSecond from "./components/HeadingTwoSecond";
import OrderList from "./components/OrderList";
import UnOrderList from "./components/UnOrderList";

export default function App() {
    return (
        <>
            <HeadingOne />
            <HeadingTwo />
            <OrderList />
            <HeadingTwoSecond />
            <UnOrderList />
        </>
    );
}