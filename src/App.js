/** @format */

import { useState } from "react";
import "./App.css";
import Content from "./components/Content/Content";
import Navigation from "./components/Navigation/Navigation";

function App() {
	const [active, setActive] = useState("user");
	const [items, setItems] = useState([]);
	return (
		<div className="App">
			<Navigation active={active} setActive={setActive} setItems={setItems} />
			<Content active={active} items={items} />
		</div>
	);
}

export default App;
