import LoginForm from "@/components/LoginForm";
import PhoneMockup from "@/components/PhoneMockup";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="flex items-center gap-8">
          {/* Phone Mockup - Hidden on mobile */}
          <PhoneMockup />

          {/* Login Form */}
          <LoginForm />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
