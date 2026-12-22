import Header from "@/components/Header";
import SEO from "@/components/seo/SEO";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Shield } from "lucide-react";

const CONTACT_EMAIL = "contact@dualmusic.pro";

interface PolicySection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  /** Ancre stable : la Play Console pointe vers #suppression pour la suppression de compte. */
  id?: string;
}

interface PolicyContent {
  updated: string;
  intro: string;
  sections: PolicySection[];
}

const CONTENT: Record<"fr" | "en", PolicyContent> = {
  fr: {
    updated: "21 décembre 2026",
    intro:
      "Cette politique explique quelles données Dual Music collecte, pourquoi, et comment vous gardez la main dessus. Elle s'applique au site dualmusic.pro et aux applications mobiles Dual Music (Android et iOS), édités par Cinergy Network.",
    sections: [
      {
        title: "Données que nous collectons",
        paragraphs: ["Nous collectons uniquement les données nécessaires au fonctionnement du service :"],
        items: [
          "Compte : nom, nom d'utilisateur, adresse e-mail, numéro de téléphone (facultatif), mot de passe (conservé sous forme chiffrée) et, si vous utilisez la connexion Google, les informations de base de votre compte Google (nom, e-mail, photo).",
          "Profil : photo de profil et informations que vous choisissez d'afficher.",
          "Directs : la vidéo et le son que vous diffusez pendant un live, un duel, un concert ou une compétition, ainsi que leurs enregistrements (replays).",
          "Messages : les messages que vous envoyez dans le chat des directs et les dédicaces.",
          "Achats et paiements : historique de vos rechargements de crédits, achats, cadeaux, votes et retraits, ainsi que le numéro ou le moyen de paiement utilisé pour un retrait.",
          "Activité : artistes suivis, votes, participations et préférences de notification.",
          "Appareil : identifiant technique de l'appareil et jeton de notification, pour sécuriser votre connexion et vous envoyer des notifications.",
        ],
      },
      {
        title: "Caméra, micro et notifications",
        paragraphs: [
          "L'application demande l'accès à la caméra et au micro uniquement pour diffuser en direct. Ils ne sont activés que lorsque vous lancez ou rejoignez un direct en tant qu'intervenant, et vous pouvez les couper à tout moment.",
          "L'autorisation de notification sert à vous prévenir des directs, des résultats et de l'activité de votre compte. Vous pouvez retirer ces autorisations dans les réglages de votre téléphone.",
          "Nous ne collectons ni votre position, ni vos contacts, ni les fichiers de votre téléphone.",
        ],
      },
      {
        title: "Pourquoi nous utilisons vos données",
        items: [
          "Créer et gérer votre compte, et sécuriser votre connexion.",
          "Diffuser les directs et proposer les replays.",
          "Traiter vos paiements, vos crédits et vos retraits.",
          "Vous envoyer des notifications et des e-mails liés à votre compte et à votre activité.",
          "Modérer les contenus, traiter les signalements et prévenir la fraude.",
        ],
        paragraphs: ["Nous n'utilisons pas vos données pour de la publicité ciblée et nous ne les vendons pas."],
      },
      {
        title: "Avec qui vos données sont partagées",
        paragraphs: [
          "Vos données sont traitées par des prestataires techniques qui agissent pour notre compte, uniquement pour fournir le service :",
        ],
        items: [
          "un service de diffusion vidéo en direct (LiveKit), pour acheminer l'image et le son des directs ;",
          "un service de notifications (Firebase Cloud Messaging de Google) ;",
          "Google, si vous choisissez la connexion avec Google ;",
          "des prestataires de paiement (par exemple CinetPay), qui traitent vos paiements. Nous ne conservons pas vos numéros de carte bancaire ;",
          "nos hébergeurs et notre service d'envoi d'e-mails.",
        ],
      },
      {
        title: "Ce qui est visible par les autres utilisateurs",
        paragraphs: [
          "Votre nom d'utilisateur, votre photo de profil, vos directs, leurs replays et vos messages dans le chat sont visibles par les autres utilisateurs. Votre e-mail, votre téléphone et vos informations de paiement ne le sont jamais.",
        ],
      },
      {
        title: "Durée de conservation",
        paragraphs: [
          "Vos données sont conservées tant que votre compte est actif. Après la suppression du compte, elles sont effacées, à l'exception des données que la loi nous oblige à garder, comme les écritures comptables liées à vos transactions.",
        ],
      },
      {
        id: "suppression",
        title: "Supprimer votre compte et vos données",
        paragraphs: ["Vous pouvez demander la suppression de votre compte à tout moment :"],
        items: [
          "dans l'application mobile : Profil, puis Préférences, puis « Supprimer mon compte » ;",
          "sur le site : dans votre Profil, « Supprimer mon compte » ;",
          `par e-mail à ${CONTACT_EMAIL}, depuis l'adresse liée à votre compte.`,
        ],
      },
      {
        title: "Délai de suppression",
        paragraphs: [
          "La suppression devient définitive 20 jours après votre demande. Pendant ce délai, vous pouvez l'annuler depuis votre profil. Passé ce délai, votre compte et vos données personnelles sont supprimés, sauf les données que la loi nous oblige à conserver.",
        ],
      },
      {
        title: "Sécurité",
        paragraphs: [
          "Les échanges entre votre appareil et nos serveurs sont chiffrés (HTTPS). Les mots de passe sont conservés sous forme chiffrée et l'accès aux données est limité aux personnes qui en ont besoin.",
        ],
      },
      {
        title: "Âge minimum",
        paragraphs: [
          "Dual Music s'adresse aux personnes de 18 ans et plus. Nous ne collectons pas sciemment de données concernant des mineurs. Si vous pensez qu'un mineur a créé un compte, écrivez-nous pour que nous le supprimions.",
        ],
      },
      {
        title: "Vos droits",
        paragraphs: [
          `Vous pouvez consulter et modifier vos données depuis votre profil, en demander une copie, vous opposer à un traitement ou demander leur suppression. Pour exercer ces droits, écrivez à ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "Modifications de cette politique",
        paragraphs: [
          "Nous pouvons mettre à jour cette politique. La date de dernière mise à jour figure en haut de la page. En cas de changement important, nous vous en informons dans l'application ou par e-mail.",
        ],
      },
      {
        title: "Nous contacter",
        paragraphs: [`Cinergy Network — Dual Music. Pour toute question sur vos données : ${CONTACT_EMAIL}.`],
      },
    ],
  },
  en: {
    updated: "December 21, 2026",
    intro:
      "This policy explains what data Dual Music collects, why, and how you stay in control of it. It applies to the dualmusic.pro website and to the Dual Music mobile apps (Android and iOS), published by Cinergy Network.",
    sections: [
      {
        title: "Data we collect",
        paragraphs: ["We only collect the data needed to run the service:"],
        items: [
          "Account: name, username, email address, phone number (optional), password (stored in encrypted form) and, if you sign in with Google, your basic Google account details (name, email, photo).",
          "Profile: profile photo and the information you choose to display.",
          "Live streams: the video and audio you broadcast during a live, duel, concert or competition, and their recordings (replays).",
          "Messages: the messages you send in live chats and your dedications.",
          "Purchases and payments: history of your credit top-ups, purchases, gifts, votes and withdrawals, and the number or payment method used for a withdrawal.",
          "Activity: followed artists, votes, participations and notification preferences.",
          "Device: a technical device identifier and a notification token, to secure your session and send you notifications.",
        ],
      },
      {
        title: "Camera, microphone and notifications",
        paragraphs: [
          "The app asks for camera and microphone access only to broadcast live. They are turned on only when you start or join a live stream as a speaker, and you can turn them off at any time.",
          "The notification permission is used to tell you about live streams, results and account activity. You can withdraw these permissions in your phone settings.",
          "We do not collect your location, your contacts or the files on your phone.",
        ],
      },
      {
        title: "Why we use your data",
        items: [
          "To create and manage your account and secure your session.",
          "To broadcast live streams and offer replays.",
          "To process your payments, credits and withdrawals.",
          "To send you notifications and emails about your account and activity.",
          "To moderate content, handle reports and prevent fraud.",
        ],
        paragraphs: ["We do not use your data for targeted advertising and we do not sell it."],
      },
      {
        title: "Who your data is shared with",
        paragraphs: [
          "Your data is processed by technical providers acting on our behalf, solely to deliver the service:",
        ],
        items: [
          "a live video streaming service (LiveKit), to carry the video and audio of live streams;",
          "a notification service (Google's Firebase Cloud Messaging);",
          "Google, if you choose to sign in with Google;",
          "payment providers (for example CinetPay), which process your payments. We do not store your bank card numbers;",
          "our hosting providers and our email delivery service.",
        ],
      },
      {
        title: "What other users can see",
        paragraphs: [
          "Your username, profile photo, live streams, their replays and your chat messages are visible to other users. Your email, phone number and payment details never are.",
        ],
      },
      {
        title: "Retention",
        paragraphs: [
          "Your data is kept for as long as your account is active. After the account is deleted, it is erased, except for data we are legally required to keep, such as accounting records of your transactions.",
        ],
      },
      {
        id: "suppression",
        title: "Deleting your account and data",
        paragraphs: ["You can request deletion of your account at any time:"],
        items: [
          "in the mobile app: Profile, then Preferences, then “Delete my account”;",
          "on the website: in your Profile, “Delete my account”;",
          `by email to ${CONTACT_EMAIL}, from the address linked to your account.`,
        ],
      },
      {
        title: "Deletion delay",
        paragraphs: [
          "Deletion becomes final 20 days after your request. During that period you can cancel it from your profile. After that, your account and personal data are deleted, except for data we are legally required to keep.",
        ],
      },
      {
        title: "Security",
        paragraphs: [
          "Traffic between your device and our servers is encrypted (HTTPS). Passwords are stored in encrypted form and access to data is limited to the people who need it.",
        ],
      },
      {
        title: "Minimum age",
        paragraphs: [
          "Dual Music is intended for people aged 18 and over. We do not knowingly collect data about minors. If you believe a minor has created an account, write to us so we can delete it.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          `You can view and edit your data from your profile, request a copy, object to processing or request deletion. To exercise these rights, write to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        title: "Changes to this policy",
        paragraphs: [
          "We may update this policy. The last-updated date is shown at the top of the page. If a change is significant, we will tell you in the app or by email.",
        ],
      },
      {
        title: "Contact us",
        paragraphs: [`Cinergy Network — Dual Music. For any question about your data: ${CONTACT_EMAIL}.`],
      },
    ],
  },
};

const Privacy = () => {
  const { t, language } = useLanguage();
  const content = language === "en" ? CONTENT.en : CONTENT.fr;

  return (
    <div className="min-h-screen bg-background">
      <SEO title="Politique de confidentialité — Dual Music" description="Comment Dual Music protège vos données personnelles." path="/privacy" />
      <Header />

      <main className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              {t("privacyTitle")}
            </h1>
            <p className="text-muted-foreground">
              {t("lastUpdated")}: {content.updated}
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardContent className="prose prose-invert max-w-none p-8 space-y-6">
              <p className="text-muted-foreground">{content.intro}</p>

              {content.sections.map((section, index) => (
                <section key={section.title} id={section.id}>
                  <h2 className="text-xl font-bold text-foreground mb-4">
                    {index + 1}. {section.title}
                  </h2>
                  {section.paragraphs?.slice(0, section.items ? 1 : undefined).map((text) => (
                    <p key={text} className="text-muted-foreground mb-3">{text}</p>
                  ))}
                  {section.items && (
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.items && section.paragraphs?.slice(1).map((text) => (
                    <p key={text} className="text-muted-foreground mt-3">{text}</p>
                  ))}
                </section>
              ))}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
