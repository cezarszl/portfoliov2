import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import initTranslations from "@/app/i18n";
import { isLocale } from "../lib/locale-path";
import { pageMetadata } from "../lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { t } = await initTranslations("de", ["translation"]);
  return pageMetadata({ locale: "de", path: "/impressum", title: t("seo.legal.title"), description: t("seo.legal.description"), alternates: false });
}

const Impressum = () => {
  return (
    <main className="impressum">
      <h1>Impressum</h1>
      <p>Angaben gemäß § 5 TMG</p>
      <p>
        Cezary Szal <br />
        Posener Str 61
        <br />
        30659 Hannover <br />
      </p>
      <p>
        <strong>Vertreten durch: </strong>
        <br />
        Cezary Szal
        <br />
      </p>
      <p>
        <strong>Kontakt:</strong>
        <br />
        Telefon: +49-17623237640
        <br /> E-Mail:{" "}
        <a href="mailto:cezarszl@gmail.com">cezarszl@gmail.com</a>
      </p>
      <br />
      <p>
        <strong>Haftungsausschluss: </strong>
        <br />
        <br />
        <strong>Haftung für Inhalte</strong>
        <br />
        <br />
        Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die
        Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir
        jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7
        Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen
        Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
        Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
        gespeicherte fremde Informationen zu überwachen oder nach Umständen zu
        forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
        Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
        Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der
        Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von
        entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
        entfernen.
        <br />
        <br />
        <strong>Haftung für Links</strong>
        <br />
        <br />
        Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren
        Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden
        Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten
        Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten
        verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
        Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte
        waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente
        inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
        Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden
        von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
        <br />
        <br />
        <strong>Google Analytics</strong>
        <br />
        <br />
        Diese Website benutzt Google Analytics, einen Webanalysedienst der
        Google Inc. (&apos;&apos;Google&apos;&apos;). Google Analytics verwendet
        sog. &apos;&apos;Cookies&apos;&apos;, Textdateien, die auf Ihrem
        Computer gespeichert werden und die eine Analyse der Benutzung der
        Website durch Sie ermöglicht. Die durch den Cookie erzeugten
        Informationen über Ihre Benutzung dieser Website (einschließlich Ihrer
        IP-Adresse) wird an einen Server von Google in den USA übertragen und
        dort gespeichert. Google wird diese Informationen benutzen, um Ihre
        Nutzung der Website auszuwerten, um Reports über die Websiteaktivitäten
        für die Websitebetreiber zusammenzustellen und um weitere mit der
        Websitenutzung und der Internetnutzung verbundene Dienstleistungen zu
        erbringen. Auch wird Google diese Informationen gegebenenfalls an Dritte
        übertragen, sofern dies gesetzlich vorgeschrieben oder soweit Dritte
        diese Daten im Auftrag von Google verarbeiten. Google wird in keinem
        Fall Ihre IP-Adresse mit anderen Daten der Google in Verbindung bringen.
        Sie können die Installation der Cookies durch eine entsprechende
        Einstellung Ihrer Browser Software verhindern; wir weisen Sie jedoch
        darauf hin, dass Sie in diesem Fall gegebenenfalls nicht sämtliche
        Funktionen dieser Website voll umfänglich nutzen können. Durch die
        Nutzung dieser Website erklären Sie sich mit der Bearbeitung der über
        Sie erhobenen Daten durch Google in der zuvor beschriebenen Art und
        Weise und zu dem zuvor benannten Zweck einverstanden.
      </p>
      <br />
      Website Impressum von{" "}
      <a href="https://www.impressum-generator.de">impressum-generator.de</a>
    </main>
  );
};

export default Impressum;
