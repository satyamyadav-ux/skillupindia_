import "./styles/global.css";
import { useRouter } from "./hooks/useRouter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Mentors from "./pages/Mentors";
import Courses from "./pages/Courses";
import Career from "./pages/Career";
import Articles from "./pages/Articles";
import Community from "./pages/Community";
import MentorDetail from "./pages/MentorDetail";
import CourseDetail from "./pages/CourseDetail";
import VideoCall from "./pages/VideoCall";
import Admin from "./pages/Admin";

function PageRenderer({ page, params, navigate }) {
  switch (page) {
    case "index":
      return <Home navigate={navigate} />;
    case "mentors":
      return <Mentors navigate={navigate} />;
    case "courses":
      return <Courses navigate={navigate} />;
    case "career":
      return <Career navigate={navigate} />;
    case "articles":
      return <Articles navigate={navigate} />;
    case "community":
      return <Community navigate={navigate} />;
    case "mentor-detail":
      return <MentorDetail navigate={navigate} params={params} />;
    case "course-detail":
      return <CourseDetail navigate={navigate} params={params} />;
    case "videocall":
      return <VideoCall navigate={navigate} params={params} />;
    case "admin":
      return <Admin navigate={navigate} />;
    default:
      return <Home navigate={navigate} />;
  }
}

export default function App() {
  const { page, params, navigate } = useRouter();

  // VideoCall has its own full-screen layout — no footer
  const isFullScreen = page === "videocall";

  return (
    <>
      <Navbar navigate={navigate} />
      <main>
        <PageRenderer page={page} params={params} navigate={navigate} />
      </main>
      {!isFullScreen && <Footer />}
    </>
  );
}