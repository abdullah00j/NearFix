import ImageSection from "../../components/Auth/ImageSection";
import AuthSection from "../../components/Auth/AuthSection";
export default function Login() {
  return (
    <main className="min-h-screen font-sans text-text md:h-screen md:overflow-hidden">
      <div className="grid min-h-screen md:grid-cols-2">
        <ImageSection />
        <AuthSection />
      </div>
    </main>
  );
}
