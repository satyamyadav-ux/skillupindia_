import "./Global.css";
import { useRouter } from "./useRouter";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./Home";
import Mentors from "./Mentors";
import Courses from "./Courses";
import Career from "./Career";
import Articles from "./Articles";
import Community from "./Community";
import MentorDetail from "./Mentordetail";
import CourseDetail from "./Coursedetail";
import VideoCall from "./Videocall";
import Admin from "./Admin";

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
      return <Mentordetail navigate={navigate} params={params} />;
    case "course-detail":
      return <Coursedetail navigate={navigate} params={params} />;
    case "videocall":
      return <Videocall navigate={navigate} params={params} />;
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