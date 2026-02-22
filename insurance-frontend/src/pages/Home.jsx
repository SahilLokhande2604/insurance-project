import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { PolicyCard } from "../components/PolicyCard";
import { ArrowRight, CheckCircle, Shield, Clock, Award } from "lucide-react";
import Navbar from "../components/NavbarNew";
import Footer from "../components/FooterNew";
import { useEffect, useState } from "react";
import policyApi from "../api/policyApi";

export default function Home() {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch policies from backend
  useEffect(() => {
    const fetchPolicies = async () => {
      try {
        setLoading(true);
        const data = await policyApi.getAllPolicies();
        setPolicies(data);
      } catch (err) {
        console.error("Error fetching policies:", err);
        setError("Failed to load policies");
      } finally {
        setLoading(false);
      }
    };

    fetchPolicies();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1A73E8] to-[#34A853] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl mb-6 font-bold">
                Secure Your Future with Smart Insurance
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Comprehensive coverage plans tailored to protect what matters most.
                Get started in minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-black"
                >
                  <Link to="/policies">
                    Explore Policies
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="border-2 border-white text-white bg-white/10 hover:bg-white hover:text-black"
                >
                  <Link to="/support">Get Quote</Link>
                </Button>
              </div>
            </div>

            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1659352786973-82ae3af461a3"
                alt="Family Protection"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section id="policies" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 font-bold">
              Choose Your Insurance Plan
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive protection plans for every need
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-6">
            {/* Loading State */}
            {loading && (
              <div className="col-span-full text-center text-gray-500">
                Loading policies...
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="col-span-full text-center text-red-500">
                {error}
              </div>
            )}

            {/* Policies Grid */}
            {!loading && !error && policies.length > 0 &&
              policies.map((policy) => (
                <PolicyCard key={policy.id} policy={policy} />
              ))
            }

            {/* Empty State */}
            {!loading && !error && policies.length === 0 && (
              <div className="col-span-full text-center text-gray-500">
                No policies available
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6 font-bold">
                Why Choose SecureLife?
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#34A853]" />
                  <div>
                    <h4 className="font-semibold">Comprehensive Coverage</h4>
                    <p className="text-gray-600">
                      Medical, life, accident, and vehicle insurance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#34A853]" />
                  <div>
                    <h4 className="font-semibold">24/7 Support</h4>
                    <p className="text-gray-600">
                      Round-the-clock customer support.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#34A853]" />
                  <div>
                    <h4 className="font-semibold">Easy Claims</h4>
                    <p className="text-gray-600">
                      Quick claim settlement within 7 days.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-[#34A853]" />
                  <div>
                    <h4 className="font-semibold">No Hidden Charges</h4>
                    <p className="text-gray-600">
                      Transparent pricing with no surprise costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1766818438279-ed7dc1b9611b"
                alt="Happy Family"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-[#1A73E8] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-4 font-bold">
            Ready to Get Protected?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of satisfied customers.
          </p>

          <Button
            asChild
            size="lg"
            className="border-2 border-white text-white hover:bg-white hover:text-[#1A73E8] hover:scale-105 transition-all duration-300"
          >
            <Link to="/login">Get Started Today</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}