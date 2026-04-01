import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft } from "lucide-react";

const CustomerServicePolicy = () => {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold">
              The Clean <span className="text-gradient">Corner</span>
            </span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Customer Service <span className="text-gradient">Policy</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The Clean Corner — Operating in Ottawa, Ontario (planned expansion to other provinces)
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-10">

            {/* 1 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Clean Corner connects clients with independent cleaning professionals ("Cleaners") to provide residential cleaning services. Cleaners are independent contractors, not employees of The Clean Corner. All services are subject to this Policy and your booking terms.
              </p>
            </div>

            {/* 2 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">2. Service Booking & Payment</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">2.1</strong> All services must be booked in advance through our system or accepted by email confirmation.</li>
                <li><strong className="text-foreground">2.2</strong> Full payment is required at the time of booking or after based on the agreed term with client. Prices are based on information provided and may be adjusted if the scope of work changes.</li>
                <li><strong className="text-foreground">2.3</strong> Taxes and processing fees are included in the total service price.</li>
                <li><strong className="text-foreground">2.4</strong> Cleaners are paid per job, and service fees are distributed after the service is complete.</li>
              </ul>
            </div>

            {/* 3 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">3. Cancellation & Rescheduling</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">3.1 24-Hour Notice:</strong> Clients may cancel or reschedule without penalty if done 24 hours before the scheduled service.</li>
                <li><strong className="text-foreground">3.2 Late Cancellations:</strong> Cancellations made less than 24 hours before service may incur a cancellation fee of up to 50% of the booked service price.</li>
                <li><strong className="text-foreground">3.3 Same-Day / Non-Access:</strong> Cancellations on the same day or if the Cleaner cannot access the property (e.g., locked out) will result in a charge of 100% of the service price.</li>
                <li><strong className="text-foreground">3.4 No-Show Fees:</strong> If the Cleaner arrives and is unable to perform work due to client absence or lack of access, full service fees will apply.</li>
              </ul>
            </div>

            {/* 4 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">4. Client Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">4.1</strong> Clients must ensure safe access and a secure environment for Cleaners. This includes:
              </p>
              <ul className="space-y-2 text-muted-foreground list-disc pl-6 mt-3">
                <li>Leaving keys or access codes in advance or confirming arrival windows</li>
                <li>Clearing clutter and securing pets</li>
                <li>Ensuring utilities (water, electricity) are functioning</li>
                <li>Advising of any special conditions or fragile items before booking</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                <strong className="text-foreground">4.2</strong> The Clean Corner is not responsible for conditions that prevent service delivery.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">5. Satisfaction Guarantee & Disputes</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">5.1</strong> If you believe the service was not completed as agreed, you must notify us within 24 hours of the service end time.</li>
                <li><strong className="text-foreground">5.2</strong> We will assess your concern and may offer a re-clean of the specific areas at no additional cost.</li>
                <li><strong className="text-foreground">5.3</strong> Re-clean requests must be based on areas included in the original booking scope.</li>
                <li><strong className="text-foreground">5.4</strong> The Clean Corner does not guarantee refunds except at our sole discretion.</li>
                <li><strong className="text-foreground">5.5</strong> Refunds, if issued, may be in the form of account credit or partial cash refund depending on the situation.</li>
                <li><strong className="text-foreground">5.6</strong> Complaints made after 24 hours are outside the satisfaction window and may not be eligible for re-clean or refund.</li>
              </ul>
            </div>

            {/* 6 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">6. Damage & Theft Claims</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">6.1</strong> All claims for damage or theft must be reported within 24 hours of service completion.</li>
                <li>
                  <strong className="text-foreground">6.2</strong> Claims must include:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Photos showing the issue</li>
                    <li>Date/time of discovery</li>
                    <li>Description of the item(s) affected</li>
                    <li>Estimated value</li>
                  </ul>
                </li>
                <li><strong className="text-foreground">6.3</strong> Pre-existing damage or normal wear and tear is not eligible for compensation.</li>
                <li><strong className="text-foreground">6.4</strong> The Clean Corner reserves the right to investigate claims.</li>
                <li>
                  <strong className="text-foreground">6.5</strong> Compensation, if approved, may include:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Repair costs</li>
                    <li>Replacement cost</li>
                    <li>Up to limits defined per claim (e.g., not exceeding the original service amount), at The Clean Corner's discretion.</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-foreground">6.6</strong> The Clean Corner is not responsible for damage or theft if it results from:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Items not properly secured or disclosed prior to the service</li>
                    <li>Structural defects</li>
                    <li>Unreported hazards</li>
                    <li>Client negligence</li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* 7 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">7. Limitation of Liability</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">7.1</strong> The Clean Corner coordinates services but does not direct, employ, supervise, or control Cleaners. Cleaners are independent contractors.</li>
                <li>
                  <strong className="text-foreground">7.2</strong> To the fullest extent permitted by law, The Clean Corner is not liable for:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Injury to person or property</li>
                    <li>Losses arising from services rendered</li>
                    <li>Indirect or consequential damages</li>
                  </ul>
                </li>
                <li><strong className="text-foreground">7.3</strong> The maximum liability for any claim is limited to the total amount paid by the client for that specific service.</li>
              </ul>
            </div>

            {/* 8 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">8. Non-Solicitation</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">8.1</strong> Clients agree not to directly hire, solicit, or engage any Cleaner introduced through The Clean Corner for a period of 12 months after the date of the service without written permission.</li>
                <li><strong className="text-foreground">8.2</strong> If a client violates this clause, they may be responsible for a placement fee up to $2,500 or the value of projected 12 months of bookings — whichever is greater.</li>
              </ul>
            </div>

            {/* 9 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">9. Privacy & Confidentiality</h2>
              <ul className="space-y-3 text-muted-foreground list-none pl-0">
                <li><strong className="text-foreground">9.1</strong> Client contact information, addresses, and access details will only be shared with Cleaners for the purpose of completing services.</li>
                <li>
                  <strong className="text-foreground">9.2</strong> The Clean Corner will not disclose client information to third parties except:
                  <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>To fulfill service</li>
                    <li>For legal requirements</li>
                    <li>As outlined in our Privacy Policy</li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* 10 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">10. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                This Policy and all disputes arising from services are governed by the laws of the Province of Ontario and the federal laws of Canada.
              </p>
            </div>

            {/* 11 */}
            <div>
              <h2 className="text-2xl font-bold text-foreground">11. Changes & Updates</h2>
              <p className="text-muted-foreground leading-relaxed">
                The Clean Corner reserves the right to update this policy at any time. Updated policies will be effective when posted on our website or emailed to registered clients.
              </p>
            </div>

            {/* 12 */}
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact</h2>
              <p className="text-muted-foreground mb-4">For complaints, claims, or support:</p>
              <div className="space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Email:</strong>{" "}
                  <a href="mailto:thecleancornerr@gmail.com" className="text-primary hover:text-primary/80 transition-colors">
                    thecleancornerr@gmail.com
                  </a>
                </p>
                <p><strong className="text-foreground">Phone:</strong>{" "}
                  <a href="tel:3435002280" className="text-primary hover:text-primary/80 transition-colors">
                    (343) 500-2280
                  </a>
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} The Clean Corner. All rights reserved.
        </div>
      </footer>
    </main>
  );
};

export default CustomerServicePolicy;
