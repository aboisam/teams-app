import { useState } from "react";

export default function App() {
  const [agreed, setAgreed] = useState(false);

  const handleContinue = () => {
    if (agreed) {
      window.location.href = "https://mozukhealthgroup.org/";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      <div className="max-w-4xl w-full bg-white shadow-xl rounded-2xl p-8 space-y-8">
        <h1 className="text-3xl font-bold text-center text-blue-900">
          Mozuk Healthcare Group – Terms & Conditions
        </h1>
        <p className="text-sm text-gray-500 text-center">
          Last updated: September 25, 2025
        </p>

        {/* Scrollable Terms */}
        <div className="space-y-6 max-h-[420px] overflow-y-auto pr-2">
          <section>
            <h2 className="text-xl font-semibold">1. Introduction</h2>
            <p className="mt-2">
              Welcome to Mozuk Healthcare Group. By accessing or using our
              hospitals, diagnostic centers, laboratories, or medical equipment
              services, you agree to comply with these Terms & Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">2. Medical Services Disclaimer</h2>
            <p className="mt-2">
              All medical advice, diagnostics, and treatments provided by Mozuk
              Healthcare Group are delivered by qualified professionals. However,
              services are subject to medical best practices and cannot guarantee
              specific outcomes. Patients must follow prescribed instructions
              diligently.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">3. Laboratory & Diagnostics</h2>
            <p className="mt-2">
              Laboratory test results are provided solely for medical use. Mozuk
              Healthcare Group is not liable for misuse, misinterpretation, or
              unauthorized distribution of diagnostic results.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">4. Equipment Supply</h2>
            <p className="mt-2">
              All medical equipment supplied is intended for lawful healthcare use
              only. Warranty and liability are subject to the terms of each
              supplier. Unauthorized resale or misuse is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">5. Patient Responsibilities</h2>
            <p className="mt-2">
              Patients and clients are responsible for providing accurate
              information, following medical guidance, and complying with billing
              and payment obligations. Misrepresentation of health data or
              insurance information is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">6. Confidentiality</h2>
            <p className="mt-2">
              Mozuk Healthcare Group upholds patient confidentiality in line with
              applicable laws and ethical standards. Personal health information
              will not be shared without consent, except when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">7. Limitation of Liability</h2>
            <p className="mt-2">
              While we strive for excellence in all services, Mozuk Healthcare
              Group is not liable for indirect, incidental, or consequential
              damages arising from the use of our facilities, diagnostics, or
              equipment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">8. Governing Law</h2>
            <p className="mt-2">
              These Terms are governed by the laws of your jurisdiction. Any
              disputes will be handled exclusively in competent courts within that
              jurisdiction.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">9. Contact Us</h2>
            <p className="mt-2">
              For questions about these Terms, please contact us at{" "}
              <a
                href="mailto:info@mozukhealthgroup.org"
                className="text-blue-600 underline"
              >
                info@mozukhealthgroup.org
              </a>
              .
            </p>
          </section>
        </div>

        {/* Agreement Section */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="agree" className="text-gray-700">
            I have read and agree to the Terms & Conditions of Mozuk Healthcare
            Group
          </label>
        </div>

        <button
          onClick={handleContinue}
          disabled={!agreed}
          className={`w-full py-3 rounded-xl font-semibold transition-colors ${agreed
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
