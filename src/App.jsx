import "./App.css";
import Layout from "./pages/Layout";
import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Events from "./pages/Events";
import StartUps from "./pages/StartUps";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Sigin from "./pages/Sigin";
import AddEvents from "./pages/AddEvents";
import Descussion from "./pages/Descussion";
import { useSelector } from "react-redux";
import ProtectedRoute from "./utils/ProtectedRoute";

function App() {
	return (
		<>
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route index element={<Home />} />
					<Route path='/events' element={<Events />} />
					<Route path='/startups' element={<StartUps />} />
					<Route path='/Dashboard' element={<ProtectedRoute>
						<Dashboard />
					</ProtectedRoute>
					} />
					<Route path='/descussion' element={<Descussion />} />
					<Route path='/login' element={<Login />} />
					<Route path='/signin' element={<Sigin />} />
					<Route path='/add-event' element={<AddEvents />} />
				</Route>
			</Routes>
		</>
	);
}

export default App;
