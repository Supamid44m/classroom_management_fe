import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ConfigProvider } from "antd";
import thTH from "antd/es/locale/th_TH";
import dayjs from "dayjs";
import buddhistEra from "dayjs/plugin/buddhistEra";
import "dayjs/locale/th";
import { BrowserRouter } from "react-router-dom";

dayjs.extend(buddhistEra);
dayjs.locale("th");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider locale={thTH}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
);
