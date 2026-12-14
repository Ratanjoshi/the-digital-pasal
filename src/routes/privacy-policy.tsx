import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/common/InfoPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | The Digital Pasal" },
      {
        name: "description",
        content: "How this frontend demonstration handles browser-stored shopping data.",
      },
      { property: "og:title", content: "Privacy Policy | The Digital Pasal" },
      {
        property: "og:description",
        content: "Local browser storage and privacy in the frontend demo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      description="Demo policy last updated 11 December 2026. This policy describes the current frontend MVP, not a production shop."
      sections={[
        {
          title: "Data stored on your device",
          body: [
            "Cart contents, wishlist product IDs, mock orders, demo profile details, recently viewed products, newsletter email and the latest contact enquiry are stored in your browser's localStorage.",
            "This information is not transmitted to a Digital Pasal server by this frontend application. It remains in the browser until you clear site data or the browser removes it.",
          ],
        },
        {
          title: "Passwords and payments",
          body: [
            "Registration and login passwords are used only for immediate form validation and are not stored. This is not secure authentication; never use a password from another account.",
            "No card, wallet or banking credentials are requested or collected. Online payment is disabled and cash-on-delivery orders are mock orders only.",
          ],
        },
        {
          title: "External images and links",
          body: [
            "Some sample product photographs are loaded from Unsplash, and social icons link to external platforms. Those third parties may receive ordinary request data such as your IP address under their own privacy policies.",
            "The product catalogue otherwise runs from local mock data. No real merchant account or customer database is connected.",
          ],
        },
        {
          title: "Cookies and your choices",
          body: [
            "The shopping features described here use localStorage rather than tracking cookies. You can clear saved demo data through your browser's site-data controls.",
            "For a production launch, this policy must be reviewed and expanded to cover actual hosting, analytics, accounts, payments, order processing and legal obligations.",
          ],
        },
      ]}
    >
      <div id="cookies" className="scroll-mt-36" />
    </InfoPage>
  );
}
