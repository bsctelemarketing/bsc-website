import Link from "next/link";
import { Cta, CheckList } from "@/components/page-shell";

const services = [
  [
    "01",
    "Livechat med mennesker",
    "Giv besøgende på din hjemmeside hjælpsom support i realtid fra dit eget team eller BSC's uddannede chatagenter.",
  ],
  [
    "02",
    "AI-assistance",
    "Besvar almindelige spørgsmål døgnet rundt, og hjælp medarbejderne med at svare hurtigere med AI-understøttede svar.",
  ],
  [
    "03",
    "Kvalificerede leads",
    "Indsaml navne, kontaktoplysninger og reel interesse for jeres tjenester, så jeres team trygt kan følge op.",
  ],
  [
    "04",
    "AI-drevet tidsbestilling",
    "Lad kunder bestille tid direkte gennem AI-chatten eller en brugervenlig bookingformular – døgnet rundt.",
  ],
];

export default function DanishHome() {
  return (
    <main>
      <section className="hero">
        <div className="hero-glow" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow light">
              2 måneder gratis – tid til at opleve reelle resultater.
            </span>

            <h1>
              Få flere kunder. Book flere aftaler.{" "}
              <em>Skab vækst i din virksomhed.</em>
            </h1>

            <p>
              BSC Live Chat hjælper din virksomhed med at besvare
              besøgendes spørgsmål, indsamle kvalificerede leads og
              være tilgængelig døgnet rundt – med jeres eget team,
              vores uddannede agenter eller AI-assistance. Oplev, hvordan livechat med mennesker, AI-assistance og automatisk tidsbestilling kan hjælpe jer med at skabe flere forretningsmuligheder, før I beslutter jer for at fortsætte. Prøveperioden inkluderer 30 automatiske AI-svar pr. måned, ubegrænset livechat med medarbejdere på relevante planer og én agentplads. 
            </p>

            <div className="button-row">
              <Link className="button" href="/da/free-trial">
                Prøv gratis i 2 måneder
              </Link>

              <Link
                className="button button-ghost"
                href="/da/how-it-works"
              >
                Se, hvordan det fungerer
              </Link>
            </div>

            <div className="trust-row">
              <span>✓ Intet kreditkort påkrævet</span>
              <span>✓ Nem installation på hjemmesiden</span>
              <span>✓ Fleksible supportmuligheder</span>
            </div>
          </div>

          <div className="chat-stage">
            <div className="chat-window">
              <div className="chat-top">
                <div>
                  <i />
                  <b>BSC Live Chat</b>
                </div>
                <span>•••</span>
              </div>

              <div className="chat-body">
                <div className="visitor">
                  <small>Besøgende på hjemmesiden</small>
                  <p>
                    Hej! Tilbyder I akut HVAC-service i Brooklyn?
                  </p>
                </div>

                <div className="agent">
                  <small>BSC AI-assistent</small>
                  <p>
                    Ja, vi kan hjælpe. Må jeg få dit navn og
                    telefonnummer, så en tekniker kan kontakte dig?
                  </p>
                </div>

                <div className="lead-card">
                  <span className="lead-icon">✓</span>
                  <div>
                    <small>Kvalificeret lead indsamlet</small>
                    <b>Serviceforespørgsel klar</b>
                  </div>
                </div>
              </div>

              <div className="chat-input">
                Skriv en besked… <span>➜</span>
              </div>
            </div>

            <div className="float-card">
              <span>↗</span>
              <div>
                <b>Gå aldrig glip af en forespørgsel</b>
                <small>Tilgængelig 24/7</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip">
        <div className="container">
          <span>Skabt til servicevirksomheder i vækst</span>
          <div>
            <b>FAST EJENDOM</b>
            <b>TANDLÆGER</b>
            <b>HVAC</b>
            <b>E-HANDEL</b>
            <b>HJEMMESERVICE</b>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              En smartere måde at hjælpe kunder på
            </span>
            <h2>Hver samtale håndteres med omhu.</h2>
            <p>
              Vælg den servicemodel, der passer til jeres team i
              dag, og skalér i takt med virksomhedens vækst.
            </p>
          </div>

          <div className="cards four">
            {services.map(([n, t, d]) => (
              <article className="service-card" key={t}>
                <span className="card-number">{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <Link href="/da/services">Læs mere →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">
              Få mere ud af trafikken på din hjemmeside
            </span>

            <h2>
              Lad ikke dit marketingbudget gå til spilde.
            </h2>

            <p>
              Mange virksomheder investerer i Google Ads,
              Facebook Ads, SEO og andre marketingkampagner for
              at få besøgende ind på deres hjemmeside – men
              trafikken er kun det første skridt.
            </p>

            <p>
              Uden dialog i realtid kan potentielle kunder
              forlade hjemmesiden, før de stiller et spørgsmål
              eller sender en forespørgsel.
            </p>

            <p>
              <strong>
                BSC Live Chat hjælper jer med at engagere og
                konvertere flere af de besøgende, I allerede har
                arbejdet hårdt på at tiltrække.
              </strong>
            </p>
          </div>

          <div className="control-panel">
            <h3>Få mere ud af jeres trafik</h3>

            <CheckList
              items={[
                "Engagér besøgende, mens de aktivt ser jeres hjemmeside",
                "Besvar spørgsmål, før potentielle kunder forlader siden",
                "Indsaml kontaktoplysninger og reel interesse",
                "Understøt flersprogede samtaler",
                "Få mere ud af jeres eksisterende marketingkampagner",
              ]}
            />

            <Link className="text-link" href="/da/free-trial">
              Prøv gratis i 2 måneder →
            </Link>
          </div>
        </div>
      </section>

            <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">AI-tidsbestilling</span>
            <h2>Gør besøgende på din hjemmeside til bookede kunder.</h2>
            <p>Lad kunderne bestille tid direkte på din hjemmeside – døgnet rundt. De kan bestille gennem en samtale med AI-assistenten eller bruge en enkel bookingformular.</p>
          </div>

          <div className="split">
            <div>
              <h3>Gør det nemt for kunderne at bestille tid</h3>
              <p>BSC kontrollerer ledige tider ud fra virksomhedens åbningstider og eksisterende bookinger. Kunderne kan vælge et passende tidspunkt og indtaste deres kontaktoplysninger.</p>
              <CheckList items={[
                "Tidsbestilling via AI-assistent eller bookingformular",
                "Oversigt over ledige datoer og tidspunkter",
                "Modtag bookingforespørgsler døgnet rundt",
                "Brug mindre tid på telefonopkald og e-mails",
                "Vælg automatisk bekræftelse eller manuel godkendelse"
              ]}/>
              <Link className="text-link" href="/da/services">Læs mere om tidsbestilling →</Link>
            </div>

            <div className="control-panel">
              <h3>Enkel tidsbestilling for dine kunder</h3>
              <img
                src="/images/appointments/Appointment1.png"
                alt="BSC-bookingformular med ledige datoer og tidspunkter"
                style={{width:"100%",height:"auto",borderRadius:"12px"}}
              />
            </div>
          </div>

          <div className="control-panel" style={{marginTop:"32px",padding:"24px"}}>
            <h3>Administrer aftaler i din kundeportal</h3>
            <p>Se bookingforespørgsler, godkend eller afvis aftaler efter behov, og få overblik over kommende aftaler på ét sted.</p>
            <img
              src="/images/appointments/Appointment2.png"
              alt="BSC-kundeportal til administration af aftaler"
              style={{width:"100%",height:"auto",borderRadius:"12px"}}
            />
          </div>

          <div style={{marginTop:"32px"}}>
            <h3>Ideelt til virksomheder, der arbejder med tidsbestilling</h3>
            <p>VVS- og ventilationsfirmaer, tandklinikker, skønhedssaloner, rengøringsfirmaer, ejendomsmæglere, autoværksteder og konsulenter kan gøre det lettere for kunderne at bestille tid.</p>
            <div className="button-row">
              <Link className="button" href="/da/free-trial">Prøv gratis i 2 måneder</Link>
              <Link className="text-link" href="/da/services">Læs mere →</Link>
            </div>
          </div>
        </div>
      </section>
<section className="section section-soft">
<div className="container">
<span className="eyebrow">Månedlig besøgsstatistik og kundetilfredshed</span>
<h2>Få indsigt i trafikken på din hjemmeside og forbedr kundeoplevelsen.</h2>
<p>BSC Live Chat hjælper din virksomhed med at følge besøgsaktiviteten, analysere chatsamtaler og måle kundetilfredsheden fra én samlet kundeportal.</p>
<div className="split">
<div>
<h3>Følg besøgende, selv når de ikke starter en chat</h3>
<p>BSC Live Chat registrerer besøgsaktivitet på din hjemmeside, også når besøgende ikke starter en chatsamtale. Det giver dig indsigt i hjemmesidens trafik ud over antallet af personer, der kontakter din virksomhed.</p>
<CheckList items={["Registrer besøgsaktivitet uden at kræve en chat","Se besøgsstatistik for udvalgte måneder","Følg chatsamtaler og registrerede kundeemner","Få indsigt i besøgendes engagement og udviklingen over tid","Se resultater direkte i din kundeportal"]}/>
<h3>Kundetilfredshedsundersøgelser efter chatten</h3>
<p>Når en agent afslutter en chatsamtale, kan den besøgende bedømme oplevelsen med 1 til 5 stjerner, angive om problemet blev løst og skrive en kommentar.</p>
<CheckList items={["Indsaml feedback efter afsluttede chatsamtaler","Følg den gennemsnitlige kundebedømmelse","Se løsningsprocent og antal femstjernede bedømmelser","Læs kommentarer og se hvilken agent der håndterede samtalen","Brug kundernes feedback til at forbedre servicen"]}/>
<Link className="text-link" href="/da/free-trial">Prøv gratis i 2 måneder →</Link>
</div>
</div>
<div className="control-panel" style={{marginTop:"32px",padding:"24px"}}>
<h3>Se din BSC Client Analytics-kundeportal</h3>
<img src="/images/bsc-client-analytics.png" alt="BSC Live Chat-kundeportal med månedlig besøgsstatistik, agentresultater og kundetilfredshedsundersøgelser" style={{width:"100%",height:"auto",borderRadius:"12px"}}/>
<p>Få overblik over hjemmesidebesøg, chatsamtaler, kundeemner og kundetilfredshed på ét sted.</p>
</div>
</div>
</section><section className="section section-soft">
        <div className="container split">
          <div>
            <span className="eyebrow">
              Tilpasset jeres virksomhed
            </span>

            <h2>
              Brug jeres medarbejdere, vores agenter eller begge
              dele.
            </h2>

            <p>
              Bevar fuld kontrol over kundesamtalerne uden at
              blive låst til én bestemt servicemodel.
            </p>

            <CheckList
              items={[
                "Jeres medarbejdere kan besvare chats fra deres egen konto",
                "AI kan levere automatiske svar og svarforslag",
                "BSC-agenter kan hjælpe, når I har brug for menneskelig support",
                "Samtaler og leads holdes samlet ét sted",
              ]}
            />

            <Link className="text-link" href="/da/pricing">
              Se fleksible priser →
            </Link>
          </div>

          <div className="control-panel">
            <div className="panel-head">
              <span>Dækningsindstillinger</span>
              <b>Live</b>
            </div>

            <div className="setting">
              <span>
                <i className="dot blue" />
                Kundens team
              </span>
              <strong>Online</strong>
            </div>

            <div className="setting">
              <span>
                <i className="dot purple" />
                AI-assistent
              </span>
              <strong>24/7</strong>
            </div>

            <div className="setting">
              <span>
                <i className="dot green" />
                BSC-agenter
              </span>
              <strong>Valgfrit</strong>
            </div>

            <div className="panel-stat">
              <small>Klar til at svare</small>
              <b>Altid tilgængelig</b>
              <div>
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">
              Enkelt fra første dag
            </span>
            <h2>Kom i gang i tre enkle trin.</h2>
          </div>

          <div className="steps">
            <article>
              <span>1</span>
              <h3>Fortæl os om jeres virksomhed</h3>
              <p>
                Vi lærer jeres tjenester, åbningstider og de
                oplysninger, I ønsker at indsamle.
              </p>
            </article>

            <article>
              <span>2</span>
              <h3>Tilføj BSC Live Chat</h3>
              <p>
                Installer den lette chatwidget på jeres
                hjemmeside med enkle instruktioner.
              </p>
            </article>

            <article>
              <span>3</span>
              <h3>Start samtaler</h3>
              <p>
                Det valgte team begynder at hjælpe besøgende og
                indsamle nye forretningsmuligheder.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-soft">
  <div className="container">
    <div className="section-heading">
      <span className="eyebrow">Sådan fungerer AI-tidsbestilling</span>
      <h2>Fra en chatbesked til en booket aftale</h2>
      <p>Lad dine kunder bestille tid direkte gennem din AI-chatassistent – døgnet rundt, også når virksomheden holder lukket.</p>
    </div>

    <div className="steps">
      <article>
        <span>1</span>
        <h3>Kunden ønsker at bestille tid</h3>
        <p>En besøgende skriver til AI-assistenten for at bestille eksempelvis en reparation, en konsultation eller et servicebesøg.</p>
      </article>

      <article>
        <span>2</span>
        <h3>AI kontrollerer ledige tider</h3>
        <p>Systemet kontrollerer virksomhedens åbningstider, aftalernes varighed og eksisterende bookinger for at finde ledige tider.</p>
      </article>

      <article>
        <span>3</span>
        <h3>AI indsamler oplysninger</h3>
        <p>Assistenten hjælper kunden med at vælge en ledig tid og indsamler de nødvendige kontakt- og bookingoplysninger.</p>
      </article>
    </div>

    <div className="control-panel" style={{marginTop:"32px"}}>
      <h3>4. Aftalen oprettes i kundeportalen</h3>
      <p>Aftalen vises i BSC-kundeportalen, hvor den enten bekræftes automatisk eller afventer virksomhedens godkendelse, afhængigt af bookingindstillingerne.</p>
      <p><strong>Booking uden AI-chat:</strong> Kunden kan også bruge bookingformularen til at vælge en ledig tid.</p>
    </div>

    <div className="button-row" style={{marginTop:"32px"}}>
      <Link className="button" href="/da/free-trial">
        Prøv gratis i 2 måneder
      </Link>
    </div>
  </div>
</section>
      <Cta />
    </main>
  );
}

