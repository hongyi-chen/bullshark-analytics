import Header from "./ui/common/Header";
import Footer from "./ui/common/Footer";
import MainContent from "./ui/common/MainContent";
import MainContentErrorBoundary from "./ui/common/MainContentErrorBoundary";

// Force dynamic rendering to ensure fresh data on each request
// since the dashboard displays real-time activity data
export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container">
        <Header />
        <div id="main-content">
          <MainContentErrorBoundary>
            <MainContent />
          </MainContentErrorBoundary>
        </div>
        <Footer />
      </div>
    </>
  );
}
