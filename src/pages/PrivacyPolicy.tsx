export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 prose prose-invert prose-headings:text-foreground prose-a:text-primary">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">Informativa sulla Privacy</h1>
        <p className="text-muted-foreground mb-12">Ultimo aggiornamento: {new Date().toLocaleDateString()}</p>

        <p>
          In VertexIQ, prendiamo molto sul serio la tua privacy. Questa Informativa sulla Privacy descrive come raccogliamo, utilizziamo e proteggiamo le tue informazioni quando usi il nostro sito web e i nostri servizi.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">1. Raccolta delle informazioni</h2>
        <p>
          Raccogliamo le informazioni che ci fornisci direttamente quando compili moduli, registri un account o ci contatti. Ciò include nome, indirizzo email, numero di telefono e paese di residenza.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">2. Utilizzo dei dati</h2>
        <p>
          Utilizziamo le informazioni raccolte per fornire, mantenere e migliorare i nostri servizi, per comunicare con te e per personalizzare la tua esperienza. Potremmo utilizzare la tua email per inviarti aggiornamenti importanti sull'account o materiale di marketing, dai quali puoi annullare l'iscrizione.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">3. Elaborazione CRM</h2>
        <p>
          Quando invii un modulo di contatto o ti registri per un account, i tuoi dettagli (inclusi numero di telefono ed email) vengono trasmessi in modo sicuro al nostro sistema CRM (Customer Relationship Management) per verificare la validità del contatto ed evitare account duplicati. Ciò garantisce l'integrità della nostra piattaforma.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">4. Cookie e Tracciamento</h2>
        <p>
          Utilizziamo cookie e tecnologie di tracciamento simili per tracciare l'attività sul nostro servizio e conservare determinate informazioni. Puoi impostare il tuo browser in modo che rifiuti tutti i cookie o indichi quando viene inviato un cookie.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">5. Sicurezza</h2>
        <p>
          Implementiamo una serie di misure di sicurezza, inclusa la crittografia di livello militare e un archivio privato sicuro, per mantenere la sicurezza delle tue informazioni personali. Tuttavia, nessun metodo di trasmissione su Internet è sicuro al 100%.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">6. Conservazione dei dati</h2>
        <p>
          Conserveremo le tue informazioni personali solo per il tempo necessario agli scopi indicati in questa Informativa sulla Privacy e nella misura necessaria per conformarci ai nostri obblighi legali.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">7. Diritti dell'utente</h2>
        <p>
          A seconda della tua posizione, potresti avere dei diritti ai sensi delle leggi sulla protezione dei dati, incluso il diritto di accedere, correggere o eliminare i tuoi dati personali. Contattaci per esercitare questi diritti.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">8. Marketing e Terze parti</h2>
        <p>
          Non vendiamo le tue informazioni personali a terzi. Potremmo condividere le informazioni con terze parti fidate che ci assistono nell'operatività del nostro sito web, nella conduzione della nostra attività o nella fornitura di servizi per te, a condizione che tali parti accettino di mantenere riservate queste informazioni.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">9. Trasferimenti Internazionali</h2>
        <p>
          Le tue informazioni, inclusi i Dati Personali, possono essere trasferite e mantenute su computer situati al di fuori del tuo stato, provincia, nazione o altra giurisdizione governativa in cui le leggi sulla protezione dei dati potrebbero differire.
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">10. Contattaci</h2>
        <p>
          Se hai domande in merito a questa Informativa sulla Privacy, ti preghiamo di contattarci all'indirizzo privacy@vertexiq.com.
        </p>
      </div>
    </div>
  );
}
