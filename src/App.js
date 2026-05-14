import Header from "./components/Header";
import Banner from "./components/Banner";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function App() {
  const galleryImages = [
    "https://picsum.photos/300?1",
    "https://picsum.photos/300?2",
    "https://picsum.photos/300?3",
    "https://picsum.photos/300?4"
  ]

  return (
    <>
      <Header />
      <Banner
        title="Welcome to React"
        text="This page was built using reusable React components and props."
      />
      <Gallery
        images={galleryImages}
      />
      <Footer />
    </>
  );
}

export default App;