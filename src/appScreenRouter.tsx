import { createBrowserRouter } from "react-router-dom";
import AppShell from "./components/AppShell";
import RegistrationScreen from "./components/screens/RegistrationScreen";
import MyDetailsScreen from "./components/screens/MyDetailsScreen";
import RegStatusScreen from "./components/screens/RegStatusScreen";
import RegCoordinatorsScreen from "./components/screens/RegCoordinatorsScreen";
import SurveyScreen from "./components/screens/SurveyScreen";
import SurveyResponsesScreen from "./components/screens/SurveyResponsesScreen";
import DownloadPage from "./components/DownloadPage";


const appScreenRouter = createBrowserRouter([
    {
        path: "/",
        element: <AppShell />,
        children: [
            { index: true, element: <SurveyScreen /> },
            { path: "/survey", element: <SurveyScreen /> },
            { path: "/survey/responses", element: <SurveyResponsesScreen /> },
            // { path: "/register", element: <RegistrationScreen /> },
            // { path: "/my-details", element: <MyDetailsScreen /> },
            // { path: "coord/my-details", element: <MyDetailsScreen /> },
            // { path: "/reg-status", element: <RegStatusScreen /> },
            // { path: "/reg-coordinator", element: <RegCoordinatorsScreen />},
            { path: "/download", element: <DownloadPage /> },
        ]
    },
])

export default appScreenRouter