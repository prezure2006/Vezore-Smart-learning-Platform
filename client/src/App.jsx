import MainLayout from "./layouts/MainLayout";

import { Routes, Route } from "react-router-dom";
import WatchPage from "./pages/watchpage/WatchPage";
import Upload from "./pages/upload/Upload";
import EditPage from "./pages/editpage/EditPage";

import ProtectedRoute from "./pages/ProtectedRoute";

import Profile from "./pages/profile/Profile";
import AuthPage from "./pages/authpages/AuthPage";
function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/upload" element={<Upload />}></Route>
        <Route path="/edit/:id" element={<EditPage />}></Route>
        <Route path="/profile/:id" element={<Profile />}></Route>
      </Route>

      <Route path="/login" element={<AuthPage key="login" mode="login" />} />

      <Route path="/signup" element={<AuthPage key="signup" mode="signup" />} />
    </Routes>
  );
}

export default App;
