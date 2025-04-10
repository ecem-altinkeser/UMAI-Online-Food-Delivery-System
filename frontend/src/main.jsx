import React from "react";
import ReactDOM from "react-dom/client"; // For React 18+
import App from "./App";
import "./css/index.css"; // Global styles
import { Provider } from "react-redux";
import { store } from "./store";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <Provider store={store}>
        <App />
    </Provider>
);