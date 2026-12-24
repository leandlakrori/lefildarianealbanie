/* Charlotte La Fleur – entretien guidé : questions à boutons, devis composé au fil des réponses, document joint, envoi à Leand.
   Les questions et le devis suivent des règles fixes (R ci-dessous). L'IA ne répond qu'aux messages écrits librement. */
(()=>{
const API='https://fil-ariane-chat.lelakrori.workers.dev/',L=['fr','en','de','nl','it'].find(x=>x===(document.documentElement.lang||'fr').slice(0,2))||'fr';
const TX={
fr:{fko:'Votre demande est bien partie, mais un fichier au moins n’est pas arrivé. Envoyez-le-nous sur WhatsApp au +33 6 14 90 54 92.',sub:'Votre assistante (IA) – Le Fil d’Ariane',hi:'Bonjour, je suis Charlotte, l’assistante virtuelle du Fil d’Ariane. Je vous pose quelques questions simples, comme au cabinet, et je prépare votre devis. Il suffit d’appuyer sur les réponses.',
 inv:'Bonjour, je suis Charlotte. Voulez-vous de l’aide ?',inv2:'Je vous pose quelques questions simples et je prépare votre devis gratuit avec vous.',oui:'Oui, aidez-moi',non:'Non merci',lbl:'Besoin d’aide ?',
 ph:'Ou écrivez votre question ici…',send:'Envoyer',close:'Fermer',note:'Assistante IA. Notre chirurgien confirme toujours.',next:'Continuer',back:'‹ Question précédente',again:'Recommencer',multi:'Vous pouvez en choisir plusieurs.',
 dv:'Votre devis',vide:'Votre devis se remplit avec vos réponses.',plus:'Ajouté à votre devis : ',err:'Je ne peux pas répondre à cette question pour le moment. L’équipe vous répond sur WhatsApp au +33 6 14 90 54 92.',libre:'Très bien. Écrivez votre question en bas, je vous réponds. Quand vous voudrez, je préparerai votre devis.',go:'Préparer mon devis',
 urg:'Allez aux urgences aujourd’hui même, ou appelez le 112. Un visage gonflé, de la fièvre ou du mal à avaler doivent être vus tout de suite par un médecin. Nous préparerons votre devis quand vous irez mieux.',call:'Appeler le 112',mal:'Si la douleur continue, consultez rapidement un dentiste près de chez vous. Pour vos soins à Tirana, continuons.',
 why:'Certaines maladies et certains médicaments changent le choix des soins, l’anesthésie ou la cicatrisation. Le chirurgien vous répond ainsi plus précisément. N’arrêtez jamais un traitement sans l’avis de votre médecin.',sph:'Ex. : diabète, tension, cœur, anticoagulant, allergie…',
 f1:'Prendre une photo',f2:'Choisir une radio, une photo ou un PDF',f3:'Je ne l’ai pas maintenant',f4:'Ajouter un autre fichier',fok:'Bien reçu : ',fbig:'Ce fichier est trop lourd (10 Mo maximum). Envoyez-le-nous plutôt sur WhatsApp.',fh:'Une photo de la radio prise avec votre téléphone suffit.',
 fin:'Votre devis estimatif est prêt. Vérifiez-le, puis laissez vos coordonnées : Leand vous répond personnellement.',ind:'Ce devis est une estimation, calculée d’après vos réponses. Il se rapproche du montant final. Le devis définitif est établi uniquement après la consultation à la clinique.',etu:'Votre cas sera étudié par notre chirurgien, qui vous fera une proposition.',vol:'Billet d’avion offert, jusqu’à 150 €',hot:'Hôtel et transferts offerts',sej:'Implants : 2 séjours au minimum, à 3 mois d’intervalle ou plus.',
 nom:'Nom et prénom',tel:'Téléphone / WhatsApp',mail:'E-mail',pays:'Pays',env:'Envoyer mon devis à Leand',enc:'Envoi en cours…',ko:'L’envoi n’a pas fonctionné. Réessayez, ou écrivez-nous sur WhatsApp au +33 6 14 90 54 92.',ok:'C’est envoyé, {n}. Leand vous recontacte par e-mail et sur WhatsApp avec votre devis. Vous n’avez plus rien à faire.',wa:'Bonjour, j’ai une question : ',
 h:'en haut',b:'en bas',
 q:{th:['Qu’est-ce qui vous amène ?','Il me manque des dents','J’ai une dent cassée ou abîmée','J’ai un problème de prothèse ou de dentier','J’ai déjà un implant','Je veux un plus beau sourire','J’ai un problème de gencives','J’ai mal','J’ai seulement une question'],
 d_urg:['Avez-vous le visage gonflé, de la fièvre ou du mal à avaler ?','Oui','Non'],
 m_ou:['Où vous manque-t-il des dents ?','En haut','En bas','En haut et en bas'],
 m_nb:['Combien de dents vous manquent {x} ?','1','2','3','4','5 ou plus','Toutes, ou presque'],
 m_os:['Un dentiste vous a-t-il déjà dit que vous manquiez d’os ?','Oui','Non','Je ne sais pas'],
 c_nb:['Combien de dents sont cassées ou abîmées ?','1','2','3','4 ou plus'],
 c_reste:['Que reste-t-il de la dent ?','Plus de la moitié','Moins de la moitié','Seulement la racine','Rien, elle est tombée','Je ne sais pas'],
 c_mal:['Cette dent fait-elle mal, au chaud ou au froid ?','Oui','Non','Elle est déjà dévitalisée'],
 p_type:['Quelle prothèse avez-vous ?','Un dentier que j’enlève','Une couronne ou un bridge fixe','Une prothèse fixée sur des implants','Je ne sais pas'],
 p_fixe:['Aimeriez-vous des dents fixes à la place du dentier ?','Oui','Non'],
 p_ou:['Où portez-vous ce dentier ?','En haut','En bas','En haut et en bas'],
 p_nb:['Combien de dents sont à refaire ?','1','2','3','4 ou plus'],
 i_quoi:['Que se passe-t-il avec votre implant ?','La couronne est cassée ou à refaire','Il n’a pas encore de couronne','Il bouge ou me fait mal','Tout va bien'],
 i_nb:['Combien d’implants sont concernés ?','1','2','3','4 ou plus'],
 s_quoi:['Que voulez-vous changer dans votre sourire ?','La couleur','La forme ou la position des dents','Les deux'],
 s_nb:['Combien de dents voulez-vous améliorer ?','2','4','6','8','10','Toutes'],
 g_quoi:['Qu’avez-vous remarqué ?','Mes gencives saignent','Mes dents bougent, ou j’ai une parodontite','Je ne sais pas'],
 sante:['Avez-vous une maladie connue, une allergie, ou prenez-vous des médicaments ?','Oui','Non'],
 sante_txt:['Écrivez vos maladies et vos médicaments.'],
 tabac:['Fumez-vous ?','Oui','Non'],
 acc:['Viendrez-vous seul ou accompagné ?','Seul(e)','Accompagné(e)','Je ne sais pas encore'],
 doc:['Avez-vous une radio panoramique, une photo ou un PDF ? Je vous aide à l’ajouter.']},
 i:{s1:'Un implant remplace la racine de la dent. La couronne posée dessus remplace la dent.',ao4:'All-on-4 : quatre implants portent des dents fixes pour toute la mâchoire.',cour:'La couronne recouvre la dent, la protège et lui redonne sa forme.',s31:'Un tenon sert à renforcer la dent avant de poser la couronne.',extr:'La racine doit être retirée avant de remplacer la dent.',endo:'Si le nerf est touché, il faut d’abord soigner l’intérieur de la dent.',fac:'La facette est une fine couche de céramique collée devant la dent.',blanc:'Le blanchiment éclaircit les dents naturelles.',greffe:'Une greffe d’os peut être nécessaire avant l’implant. La radio le montre.',s41:'Les gencives se soignent toujours avant les autres soins.',detart:'Un nettoyage complet est la première étape pour des gencives saines.',bilan:'Le chirurgien fixera le plan exact avec votre radio.',s19:'Un scanner 3D permet de voir l’état de l’implant.'}},
it:{fko:'La sua richiesta è stata inviata, ma almeno un file non è arrivato. Ce lo invii su WhatsApp al +33 6 14 90 54 92.',sub:'Assistente virtuale (IA) – Le Fil d’Ariane',hi:'Buongiorno, sono Charlotte, l’assistente virtuale di Le Fil d’Ariane. Le faccio qualche domanda semplice, come in studio, e preparo il suo preventivo. Basta toccare le risposte.',
 inv:'Buongiorno, sono Charlotte. Vuole una mano?',inv2:'Le faccio qualche domanda semplice e preparo con lei il preventivo gratuito.',oui:'Sì, mi aiuti',non:'No, grazie',lbl:'Serve aiuto?',
 ph:'Oppure scriva qui la sua domanda…',send:'Invia',close:'Chiudi',note:'Assistente IA. Il nostro chirurgo conferma sempre.',next:'Continua',back:'‹ Domanda precedente',again:'Ricomincia',multi:'Può sceglierne più di una.',
 dv:'Il suo preventivo',vide:'Il preventivo si compila man mano che risponde.',plus:'Aggiunto al preventivo: ',err:'Al momento non posso rispondere a questa domanda. Il nostro team risponde su WhatsApp al +33 6 14 90 54 92.',libre:'Va bene. Scriva la sua domanda qui sotto e le rispondo. Quando vorrà, prepareremo il preventivo.',go:'Prepara il mio preventivo',
 urg:'Vada al pronto soccorso oggi stesso, oppure chiami il 112. Con il viso gonfio, la febbre o difficoltà a deglutire bisogna farsi visitare subito da un medico. Prepareremo il preventivo quando starà meglio.',call:'Chiama il 112',mal:'Se il dolore continua, vada presto da un dentista vicino a casa. Per le sue cure a Tirana, continuiamo.',
 why:'Alcune malattie e alcuni farmaci cambiano la scelta delle cure, l’anestesia o la guarigione. Così il chirurgo può risponderle con maggiore precisione. Non interrompa mai una terapia senza il parere del suo medico.',sph:'Es.: diabete, pressione, cuore, anticoagulante, allergia…',
 f1:'Scatta una foto',f2:'Scegli una radiografia, una foto o un PDF',f3:'Non ce l’ho adesso',f4:'Aggiungi un altro file',fok:'Ricevuto: ',fbig:'Questo file è troppo pesante (massimo 10 MB). Ce lo invii su WhatsApp.',fh:'Basta una foto della radiografia fatta con il telefono.',
 fin:'La stima del preventivo è pronta. La controlli, poi lasci i suoi contatti: Leand le risponderà personalmente.',ind:'Questo preventivo è una stima, calcolata in base alle sue risposte. Si avvicina all’importo finale. Il preventivo definitivo viene redatto solo dopo la visita in clinica.',etu:'Il nostro chirurgo esaminerà il suo caso e le farà una proposta.',vol:'Biglietto aereo gratuito, fino a 150 €',hot:'Hotel e trasferimenti gratuiti',sej:'Impianti: almeno 2 soggiorni, ad almeno 3 mesi di distanza.',
 nom:'Nome e cognome',tel:'Telefono / WhatsApp',mail:'E-mail',pays:'Paese',env:'Invia il preventivo a Leand',enc:'Invio in corso…',ko:'L’invio non ha funzionato. Riprovi, o ci scriva su WhatsApp al +33 6 14 90 54 92.',ok:'Inviato, {n}. Leand la ricontatterà per e-mail e su WhatsApp con il preventivo. Non deve fare altro.',wa:'Buongiorno, ho una domanda: ',
 h:'sopra',b:'sotto',
 q:{th:['Come possiamo aiutarla?','Mi mancano dei denti','Ho un dente rotto o rovinato','Ho un problema con una protesi o una dentiera','Ho già un impianto','Vorrei un sorriso più bello','Ho un problema alle gengive','Ho dolore','Ho solo una domanda'],
 d_urg:['Ha il viso gonfio, febbre o difficoltà a deglutire?','Sì','No'],
 m_ou:['Dove le mancano i denti?','Sopra','Sotto','Sopra e sotto'],
 m_nb:['Quanti denti le mancano {x}?','1','2','3','4','5 o più','Tutti, o quasi'],
 m_os:['Un dentista le ha già detto che ha poco osso?','Sì','No','Non lo so'],
 c_nb:['Quanti denti sono rotti o rovinati?','1','2','3','4 o più'],
 c_reste:['Che cosa resta del dente?','Più della metà','Meno della metà','Solo la radice','Niente, è caduto','Non lo so'],
 c_mal:['Questo dente le fa male con il caldo o con il freddo?','Sì','No','È già devitalizzato'],
 p_type:['Che tipo di protesi ha?','Una dentiera che si toglie','Una corona o un ponte fisso','Una protesi fissata su impianti','Non lo so'],
 p_fixe:['Vorrebbe denti fissi al posto della dentiera?','Sì','No'],
 p_ou:['Dove porta questa dentiera?','Sopra','Sotto','Sopra e sotto'],
 p_nb:['Quanti denti sono da rifare?','1','2','3','4 o più'],
 i_quoi:['Che cosa succede con il suo impianto?','La corona è rotta o da rifare','Non ha ancora una corona','Si muove o mi fa male','Va tutto bene'],
 i_nb:['Quanti impianti sono interessati?','1','2','3','4 o più'],
 s_quoi:['Che cosa vuole cambiare nel suo sorriso?','Il colore','La forma o la posizione dei denti','Entrambe le cose'],
 s_nb:['Quanti denti vuole migliorare?','2','4','6','8','10','Tutti'],
 g_quoi:['Che cosa ha notato?','Mi sanguinano le gengive','I denti si muovono, oppure ho la parodontite','Non lo so'],
 sante:['Ha una malattia nota, un’allergia, o prende farmaci?','Sì','No'],
 sante_txt:['Scriva le sue malattie e i suoi farmaci.'],
 tabac:['Fuma?','Sì','No'],
 acc:['Verrà da solo o accompagnato?','Da solo/a','Accompagnato/a','Non lo so ancora'],
 doc:['Ha una radiografia panoramica, una foto o un PDF? La aiuto ad aggiungerla.']},
 i:{s1:'Un impianto sostituisce la radice del dente. La corona che si fissa sopra sostituisce il dente.',ao4:'All-on-4: quattro impianti sostengono i denti fissi di tutta l’arcata.',cour:'La corona copre il dente, lo protegge e gli ridà la forma.',s31:'Un perno serve a rinforzare il dente prima di applicare la corona.',extr:'La radice va tolta prima di sostituire il dente.',endo:'Se il nervo è compromesso, bisogna prima curare l’interno del dente.',fac:'La faccetta è un sottile strato di ceramica incollato davanti al dente.',blanc:'Lo sbiancamento schiarisce i denti naturali.',greffe:'Prima dell’impianto può servire un innesto osseo. Lo si vede dalla radiografia.',s41:'Le gengive si curano sempre prima delle altre cure.',detart:'Una pulizia completa è il primo passo per gengive sane.',bilan:'Il chirurgo stabilirà il piano esatto con la sua radiografia.',s19:'Una TAC 3D permette di vedere lo stato dell’impianto.'}},
en:{fko:'Your request was sent, but at least one file did not arrive. Please send it to us on WhatsApp at +33 6 14 90 54 92.',sub:'Your assistant (AI) – Le Fil d’Ariane',hi:'Hello, I’m Charlotte, Le Fil d’Ariane’s virtual assistant. I’ll ask you a few simple questions, as at the clinic, and prepare your quote. Just tap the answers.',
 inv:'Hello, I’m Charlotte. Would you like some help?',inv2:'I’ll ask you a few simple questions and prepare your free quote with you.',oui:'Yes, help me',non:'No thanks',lbl:'Need help?',
 ph:'Or type your question here…',send:'Send',close:'Close',note:'AI assistant. Our surgeon always confirms.',next:'Continue',back:'‹ Previous question',again:'Start again',multi:'You can choose several.',
 dv:'Your quote',vide:'Your quote fills in as you answer.',plus:'Added to your quote: ',err:'I can’t answer that question right now. Our team replies on WhatsApp at +33 6 14 90 54 92.',libre:'Of course. Type your question below and I’ll answer. I can prepare your quote whenever you like.',go:'Prepare my quote',
 urg:'Go to the emergency department today, or call 112. A swollen face, fever or trouble swallowing must be seen by a doctor right away. We’ll prepare your quote when you feel better.',call:'Call 112',mal:'If the pain continues, see a dentist near you soon. For your treatment in Tirana, let’s continue.',
 why:'Some illnesses and medications change the choice of treatment, the anaesthesia or the healing. This lets the surgeon answer more precisely. Never stop a treatment without your doctor’s advice.',sph:'E.g. diabetes, blood pressure, heart, blood thinner, allergy…',
 f1:'Take a photo',f2:'Choose an X-ray, a photo or a PDF',f3:'I don’t have it now',f4:'Add another file',fok:'Received: ',fbig:'This file is too large (10 MB maximum). Please send it on WhatsApp instead.',fh:'A photo of the X-ray taken with your phone is enough.',
 fin:'Your estimated quote is ready. Check it, then leave your contact details: Leand will reply to you personally.',ind:'This quote is an estimate based on your answers. It is close to the final amount. The final quote is only drawn up after the consultation at the clinic.',etu:'Our surgeon will study your case and make you a proposal.',vol:'Free flight, up to €150',hot:'Free hotel and transfers',sej:'Implants: at least 2 stays, 3 months apart or more.',
 nom:'Full name',tel:'Phone / WhatsApp',mail:'Email',pays:'Country',env:'Send my quote to Leand',enc:'Sending…',ko:'Sending failed. Please try again, or message us on WhatsApp at +33 6 14 90 54 92.',ok:'It’s sent, {n}. Leand will contact you by email and WhatsApp with your quote. There is nothing more to do.',wa:'Hello, I have a question: ',
 h:'at the top',b:'at the bottom',
 q:{th:['What brings you here?','I’m missing teeth','I have a broken or damaged tooth','I have a problem with a prosthesis or denture','I already have an implant','I want a more beautiful smile','I have a gum problem','I’m in pain','I only have a question'],
 d_urg:['Do you have a swollen face, a fever or trouble swallowing?','Yes','No'],m_ou:['Where are you missing teeth?','At the top','At the bottom','Top and bottom'],m_nb:['How many teeth are missing {x}?','1','2','3','4','5 or more','All, or almost all'],m_os:['Has a dentist ever told you that you lack bone?','Yes','No','I don’t know'],
 c_nb:['How many teeth are broken or damaged?','1','2','3','4 or more'],c_reste:['How much of the tooth is left?','More than half','Less than half','Only the root','Nothing, it fell out','I don’t know'],c_mal:['Does this tooth hurt with hot or cold?','Yes','No','It has had a root canal'],
 p_type:['What kind of prosthesis do you have?','A denture I take out','A fixed crown or bridge','A prosthesis fixed on implants','I don’t know'],p_fixe:['Would you like fixed teeth instead of the denture?','Yes','No'],p_ou:['Where do you wear this denture?','At the top','At the bottom','Top and bottom'],p_nb:['How many teeth need to be redone?','1','2','3','4 or more'],
 i_quoi:['What is happening with your implant?','The crown is broken or needs replacing','It has no crown yet','It moves or hurts','Everything is fine'],i_nb:['How many implants are concerned?','1','2','3','4 or more'],
 s_quoi:['What would you like to change in your smile?','The colour','The shape or position of the teeth','Both'],s_nb:['How many teeth would you like to improve?','2','4','6','8','10','All of them'],g_quoi:['What have you noticed?','My gums bleed','My teeth move, or I have gum disease','I don’t know'],
 sante:['Do you have a known illness, an allergy, or do you take any medication?','Yes','No'],sante_txt:['Write down your illnesses and medication.'],tabac:['Do you smoke?','Yes','No'],acc:['Will you come alone or with someone?','Alone','With someone','I don’t know yet'],doc:['Do you have a panoramic X-ray, a photo or a PDF? I’ll help you add it.']},
 i:{s1:'An implant replaces the root of the tooth. The crown on top replaces the tooth.',ao4:'All-on-4: four implants hold fixed teeth for the whole jaw.',cour:'The crown covers the tooth, protects it and restores its shape.',s31:'A post strengthens the tooth before the crown is fitted.',extr:'The root must be removed before the tooth is replaced.',endo:'If the nerve is affected, the inside of the tooth must be treated first.',fac:'A veneer is a thin ceramic layer bonded to the front of the tooth.',blanc:'Whitening lightens natural teeth.',greffe:'A bone graft may be needed before the implant. The X-ray shows it.',s41:'Gums are always treated before anything else.',detart:'A full cleaning is the first step to healthy gums.',bilan:'The surgeon will set the exact plan with your X-ray.',s19:'A 3D scan shows the condition of the implant.'}},
de:{fko:'Ihre Anfrage wurde gesendet, aber mindestens eine Datei ist nicht angekommen. Bitte senden Sie sie uns per WhatsApp an +33 6 14 90 54 92.',sub:'Ihre Assistentin (KI) – Le Fil d’Ariane',hi:'Hallo, ich bin Charlotte, die virtuelle Assistentin von Le Fil d’Ariane. Ich stelle Ihnen ein paar einfache Fragen, wie in der Praxis, und bereite Ihr Angebot vor. Tippen Sie einfach auf die Antworten.',
 inv:'Hallo, ich bin Charlotte. Möchten Sie Hilfe?',inv2:'Ich stelle Ihnen ein paar einfache Fragen und bereite mit Ihnen Ihr kostenloses Angebot vor.',oui:'Ja, bitte helfen Sie mir',non:'Nein danke',lbl:'Brauchen Sie Hilfe?',
 ph:'Oder schreiben Sie Ihre Frage hier…',send:'Senden',close:'Schließen',note:'KI-Assistentin. Unser Chirurg bestätigt immer.',next:'Weiter',back:'‹ Vorherige Frage',again:'Neu beginnen',multi:'Sie können mehrere auswählen.',
 dv:'Ihr Angebot',vide:'Ihr Angebot füllt sich mit Ihren Antworten.',plus:'Zu Ihrem Angebot hinzugefügt: ',err:'Diese Frage kann ich gerade nicht beantworten. Unser Team antwortet per WhatsApp unter +33 6 14 90 54 92.',libre:'Gern. Schreiben Sie Ihre Frage unten, ich antworte Ihnen. Ihr Angebot bereite ich vor, wann immer Sie möchten.',go:'Mein Angebot erstellen',
 urg:'Gehen Sie noch heute in die Notaufnahme oder rufen Sie 112 an. Mit geschwollenem Gesicht, Fieber oder Schluckbeschwerden müssen Sie sofort zu einem Arzt. Ihr Angebot bereiten wir vor, wenn es Ihnen besser geht.',call:'112 anrufen',mal:'Wenn die Schmerzen anhalten, gehen Sie bald zu einem Zahnarzt in Ihrer Nähe. Für Ihre Behandlung in Tirana machen wir weiter.',
 why:'Manche Krankheiten und Medikamente ändern die Wahl der Behandlung, die Betäubung oder die Heilung. So kann der Chirurg Ihnen genauer antworten. Setzen Sie nie ein Medikament ohne Rat Ihres Arztes ab.',sph:'Z. B. Diabetes, Blutdruck, Herz, Blutverdünner, Allergie…',
 f1:'Foto aufnehmen',f2:'Röntgenbild, Foto oder PDF auswählen',f3:'Ich habe es gerade nicht',f4:'Weitere Datei hinzufügen',fok:'Erhalten: ',fbig:'Diese Datei ist zu groß (höchstens 10 MB). Bitte senden Sie sie per WhatsApp.',fh:'Ein Foto des Röntgenbildes mit Ihrem Handy genügt.',
 fin:'Ihr unverbindliches Angebot ist fertig. Prüfen Sie es und hinterlassen Sie Ihre Kontaktdaten: Leand antwortet Ihnen persönlich.',ind:'Dies ist eine Schätzung auf Grundlage Ihrer Antworten. Sie kommt dem Endbetrag nahe. Das endgültige Angebot wird erst nach der Untersuchung in der Klinik erstellt.',etu:'Unser Chirurg prüft Ihren Fall und macht Ihnen einen Vorschlag.',vol:'Flug kostenlos, bis 150 €',hot:'Hotel und Transfers kostenlos',sej:'Implantate: mindestens 2 Aufenthalte im Abstand von 3 Monaten oder mehr.',
 nom:'Vor- und Nachname',tel:'Telefon / WhatsApp',mail:'E-Mail',pays:'Land',env:'Mein Angebot an Leand senden',enc:'Wird gesendet…',ko:'Das Senden ist fehlgeschlagen. Bitte erneut versuchen oder per WhatsApp schreiben: +33 6 14 90 54 92.',ok:'Gesendet, {n}. Leand meldet sich per E-Mail und WhatsApp mit Ihrem Angebot. Sie müssen nichts weiter tun.',wa:'Hallo, ich habe eine Frage: ',
 h:'oben',b:'unten',
 q:{th:['Was führt Sie zu uns?','Mir fehlen Zähne','Ein Zahn ist abgebrochen oder beschädigt','Ich habe ein Problem mit einer Prothese','Ich habe bereits ein Implantat','Ich möchte ein schöneres Lächeln','Ich habe ein Problem mit dem Zahnfleisch','Ich habe Schmerzen','Ich habe nur eine Frage'],
 d_urg:['Haben Sie ein geschwollenes Gesicht, Fieber oder Schluckbeschwerden?','Ja','Nein'],m_ou:['Wo fehlen Ihnen Zähne?','Oben','Unten','Oben und unten'],m_nb:['Wie viele Zähne fehlen Ihnen {x}?','1','2','3','4','5 oder mehr','Alle oder fast alle'],m_os:['Hat Ihnen ein Zahnarzt schon gesagt, dass Ihnen Knochen fehlt?','Ja','Nein','Ich weiß es nicht'],
 c_nb:['Wie viele Zähne sind abgebrochen oder beschädigt?','1','2','3','4 oder mehr'],c_reste:['Wie viel ist vom Zahn übrig?','Mehr als die Hälfte','Weniger als die Hälfte','Nur die Wurzel','Nichts, er ist ausgefallen','Ich weiß es nicht'],c_mal:['Schmerzt dieser Zahn bei Wärme oder Kälte?','Ja','Nein','Er ist bereits wurzelbehandelt'],
 p_type:['Welche Prothese haben Sie?','Eine Prothese zum Herausnehmen','Eine feste Krone oder Brücke','Eine Prothese auf Implantaten','Ich weiß es nicht'],p_fixe:['Möchten Sie statt der Prothese feste Zähne?','Ja','Nein'],p_ou:['Wo tragen Sie diese Prothese?','Oben','Unten','Oben und unten'],p_nb:['Wie viele Zähne müssen erneuert werden?','1','2','3','4 oder mehr'],
 i_quoi:['Was ist mit Ihrem Implantat?','Die Krone ist kaputt oder muss erneuert werden','Es hat noch keine Krone','Es wackelt oder schmerzt','Alles ist in Ordnung'],i_nb:['Um wie viele Implantate geht es?','1','2','3','4 oder mehr'],
 s_quoi:['Was möchten Sie an Ihrem Lächeln ändern?','Die Farbe','Form oder Stellung der Zähne','Beides'],s_nb:['Wie viele Zähne möchten Sie verschönern?','2','4','6','8','10','Alle'],g_quoi:['Was haben Sie bemerkt?','Mein Zahnfleisch blutet','Meine Zähne wackeln oder ich habe Parodontitis','Ich weiß es nicht'],
 sante:['Haben Sie eine bekannte Krankheit, eine Allergie oder nehmen Sie Medikamente?','Ja','Nein'],sante_txt:['Schreiben Sie Ihre Krankheiten und Medikamente auf.'],tabac:['Rauchen Sie?','Ja','Nein'],acc:['Kommen Sie allein oder in Begleitung?','Allein','In Begleitung','Ich weiß es noch nicht'],doc:['Haben Sie ein Panoramaröntgenbild, ein Foto oder ein PDF? Ich helfe Ihnen beim Hinzufügen.']},
 i:{s1:'Ein Implantat ersetzt die Zahnwurzel. Die Krone darauf ersetzt den Zahn.',ao4:'All-on-4: Vier Implantate tragen feste Zähne für den ganzen Kiefer.',cour:'Die Krone umschließt den Zahn, schützt ihn und gibt ihm seine Form zurück.',s31:'Ein Stift verstärkt den Zahn, bevor die Krone gesetzt wird.',extr:'Die Wurzel muss entfernt werden, bevor der Zahn ersetzt wird.',endo:'Ist der Nerv betroffen, muss zuerst das Innere des Zahns behandelt werden.',fac:'Ein Veneer ist eine dünne Keramikschicht auf der Vorderseite des Zahns.',blanc:'Die Aufhellung macht natürliche Zähne heller.',greffe:'Vor dem Implantat kann ein Knochenaufbau nötig sein. Das Röntgenbild zeigt es.',s41:'Das Zahnfleisch wird immer vor allem anderen behandelt.',detart:'Eine gründliche Reinigung ist der erste Schritt zu gesundem Zahnfleisch.',bilan:'Der Chirurg legt den genauen Plan mit Ihrem Röntgenbild fest.',s19:'Ein 3D-Scan zeigt den Zustand des Implantats.'}},
nl:{fko:'Uw aanvraag is verzonden, maar minstens één bestand is niet aangekomen. Stuur het ons via WhatsApp op +33 6 14 90 54 92.',sub:'Uw assistente (AI) – Le Fil d’Ariane',hi:'Hallo, ik ben Charlotte, de virtuele assistente van Le Fil d’Ariane. Ik stel u enkele eenvoudige vragen, zoals in de praktijk, en maak uw offerte klaar. Tik gewoon op de antwoorden.',
 inv:'Hallo, ik ben Charlotte. Kan ik u helpen?',inv2:'Ik stel u enkele eenvoudige vragen en maak samen met u uw gratis offerte.',oui:'Ja, help mij',non:'Nee, dank u',lbl:'Hulp nodig?',
 ph:'Of typ hier uw vraag…',send:'Versturen',close:'Sluiten',note:'AI-assistente. Onze chirurg bevestigt altijd.',next:'Doorgaan',back:'‹ Vorige vraag',again:'Opnieuw beginnen',multi:'U kunt er meerdere kiezen.',
 dv:'Uw offerte',vide:'Uw offerte wordt aangevuld met uw antwoorden.',plus:'Toegevoegd aan uw offerte: ',err:'Ik kan die vraag nu niet beantwoorden. Ons team antwoordt via WhatsApp op +33 6 14 90 54 92.',libre:'Prima. Typ uw vraag onderaan en ik antwoord u. Uw offerte maak ik klaar wanneer u wilt.',go:'Mijn offerte maken',
 urg:'Ga vandaag nog naar de spoeddienst of bel 112. Een gezwollen gezicht, koorts of moeite met slikken moet meteen door een arts bekeken worden. Uw offerte maken we als u zich beter voelt.',call:'112 bellen',mal:'Als de pijn aanhoudt, ga dan snel naar een tandarts in uw buurt. Voor uw behandeling in Tirana gaan we verder.',
 why:'Sommige ziekten en medicijnen veranderen de keuze van de behandeling, de verdoving of de genezing. Zo kan de chirurg u preciezer antwoorden. Stop nooit met een behandeling zonder advies van uw arts.',sph:'Bv. diabetes, bloeddruk, hart, bloedverdunner, allergie…',
 f1:'Een foto maken',f2:'Een röntgenfoto, foto of pdf kiezen',f3:'Ik heb het nu niet',f4:'Nog een bestand toevoegen',fok:'Ontvangen: ',fbig:'Dit bestand is te groot (maximaal 10 MB). Stuur het liever via WhatsApp.',fh:'Een foto van de röntgenfoto met uw telefoon volstaat.',
 fin:'Uw voorlopige offerte is klaar. Kijk ze na en laat uw gegevens achter: Leand antwoordt u persoonlijk.',ind:'Deze offerte is een raming op basis van uw antwoorden. Ze benadert het eindbedrag. De definitieve offerte wordt pas opgemaakt na de consultatie in de kliniek.',etu:'Onze chirurg bekijkt uw geval en doet u een voorstel.',vol:'Gratis vlucht, tot € 150',hot:'Gratis hotel en transfers',sej:'Implantaten: minstens 2 verblijven, met 3 maanden of meer ertussen.',
 nom:'Naam en voornaam',tel:'Telefoon / WhatsApp',mail:'E-mail',pays:'Land',env:'Mijn offerte naar Leand sturen',enc:'Bezig met verzenden…',ko:'Verzenden is mislukt. Probeer opnieuw of schrijf ons via WhatsApp op +33 6 14 90 54 92.',ok:'Verzonden, {n}. Leand neemt contact op via e-mail en WhatsApp met uw offerte. U hoeft niets meer te doen.',wa:'Hallo, ik heb een vraag: ',
 h:'bovenaan',b:'onderaan',
 q:{th:['Waarmee kan ik u helpen?','Ik mis tanden','Ik heb een gebroken of beschadigde tand','Ik heb een probleem met een prothese of kunstgebit','Ik heb al een implantaat','Ik wil een mooiere glimlach','Ik heb een probleem met mijn tandvlees','Ik heb pijn','Ik heb alleen een vraag'],
 d_urg:['Hebt u een gezwollen gezicht, koorts of moeite met slikken?','Ja','Nee'],m_ou:['Waar mist u tanden?','Bovenaan','Onderaan','Bovenaan en onderaan'],m_nb:['Hoeveel tanden mist u {x}?','1','2','3','4','5 of meer','Alle of bijna alle'],m_os:['Heeft een tandarts u al gezegd dat u te weinig bot hebt?','Ja','Nee','Ik weet het niet'],
 c_nb:['Hoeveel tanden zijn gebroken of beschadigd?','1','2','3','4 of meer'],c_reste:['Wat blijft er over van de tand?','Meer dan de helft','Minder dan de helft','Alleen de wortel','Niets, hij is uitgevallen','Ik weet het niet'],c_mal:['Doet deze tand pijn bij warm of koud?','Ja','Nee','De zenuw is al verwijderd'],
 p_type:['Welke prothese hebt u?','Een kunstgebit dat ik uitneem','Een vaste kroon of brug','Een prothese op implantaten','Ik weet het niet'],p_fixe:['Wilt u vaste tanden in plaats van het kunstgebit?','Ja','Nee'],p_ou:['Waar draagt u dit kunstgebit?','Bovenaan','Onderaan','Bovenaan en onderaan'],p_nb:['Hoeveel tanden moeten opnieuw gemaakt worden?','1','2','3','4 of meer'],
 i_quoi:['Wat is er met uw implantaat?','De kroon is stuk of moet vervangen worden','Het heeft nog geen kroon','Het beweegt of doet pijn','Alles is in orde'],i_nb:['Om hoeveel implantaten gaat het?','1','2','3','4 of meer'],
 s_quoi:['Wat wilt u aan uw glimlach veranderen?','De kleur','De vorm of stand van de tanden','Allebei'],s_nb:['Hoeveel tanden wilt u verbeteren?','2','4','6','8','10','Allemaal'],g_quoi:['Wat hebt u gemerkt?','Mijn tandvlees bloedt','Mijn tanden bewegen, of ik heb parodontitis','Ik weet het niet'],
 sante:['Hebt u een bekende ziekte, een allergie of neemt u medicijnen?','Ja','Nee'],sante_txt:['Schrijf uw ziekten en medicijnen op.'],tabac:['Rookt u?','Ja','Nee'],acc:['Komt u alleen of met iemand?','Alleen','Met iemand','Ik weet het nog niet'],doc:['Hebt u een panoramische röntgenfoto, een foto of een pdf? Ik help u om die toe te voegen.']},
 i:{s1:'Een implantaat vervangt de wortel van de tand. De kroon erop vervangt de tand.',ao4:'All-on-4: vier implantaten dragen vaste tanden voor de hele kaak.',cour:'De kroon bedekt de tand, beschermt hem en geeft hem zijn vorm terug.',s31:'Een stift versterkt de tand voordat de kroon geplaatst wordt.',extr:'De wortel moet verwijderd worden voordat de tand vervangen wordt.',endo:'Als de zenuw aangetast is, moet eerst de binnenkant van de tand behandeld worden.',fac:'Een facing is een dun laagje keramiek op de voorkant van de tand.',blanc:'Bleken maakt natuurlijke tanden lichter.',greffe:'Voor het implantaat kan een botopbouw nodig zijn. De röntgenfoto toont dat.',s41:'Het tandvlees wordt altijd eerst behandeld.',detart:'Een grondige reiniging is de eerste stap naar gezond tandvlees.',bilan:'De chirurg bepaalt het precieze plan met uw röntgenfoto.',s19:'Een 3D-scan toont de toestand van het implantaat.'}}};
const T=TX[L],$=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CSS=`.fa-c .est{background:#fff4e5;border:1px solid #e9a23b;color:#6b4500;border-radius:12px;padding:12px;margin:10px 0;font-size:16px;line-height:1.45;font-weight:600}
#fa-chat{width:min(440px,calc(100vw - 24px));height:min(700px,calc(100vh - 130px));font-size:17px}
#fa-chat .fa-m{max-width:92%;font-size:17px;line-height:1.5}#fa-in{font-size:17px}#fa-foot{font-size:13px}#fa-foot a{font-size:15px}
#fa-dv{background:color-mix(in srgb,var(--sea) 8%,var(--bg));border-bottom:1px solid var(--line);padding:0 16px;font-size:15px;max-height:45%;overflow-y:auto;flex:none;border-radius:0;margin:0}#fa-dv summary{cursor:pointer;padding:10px 0;font-weight:700;display:flex;justify-content:space-between;gap:10px}#fa-dv summary b{color:var(--red);white-space:nowrap}#fa-dv ul,.fa-c ul{list-style:none;margin:0 0 10px;padding:0}#fa-dv li,.fa-c li{display:flex;justify-content:space-between;gap:12px;padding:4px 0}#fa-dv li span:first-child,.fa-c li span:first-child{flex:1;min-width:0}#fa-dv li span:last-child,.fa-c li span:last-child{white-space:nowrap;flex:none}#fa-dv .v{padding:10px 0;color:var(--soft)}
.fa-q{align-self:stretch;display:grid;gap:9px;padding-top:2px}.fa-q p{margin:0;font-weight:800;font-size:19px;line-height:1.35}.fa-q small,.fa-c small{color:var(--soft);font-size:14.5px;line-height:1.45;display:block}
.fa-q button,.fa-c button,.fa-q .fl{min-height:54px;border:2px solid var(--line);border-radius:14px;background:var(--bg);color:var(--ink);font:700 17px/1.3 Fil,system-ui,sans-serif;padding:11px 16px;text-align:left;cursor:pointer;box-sizing:border-box;width:100%}
.fa-q button:hover,.fa-q .fl:hover{border-color:var(--sea)}.fa-q button[aria-pressed=true]{border-color:var(--red);background:color-mix(in srgb,var(--red) 8%,var(--bg))}.fa-q button[aria-pressed=true]::before{content:"✓ ";color:var(--red)}
.fa-q .n{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.fa-q .n button{text-align:center;padding:8px 6px}.fa-q .n .w{grid-column:span 2}
.fa-q .p,.fa-c .p,.fa-q .fl.p{background:var(--red);border-color:var(--red);color:#fff;text-align:center;font-weight:800;font-size:18px}.fa-q .p:disabled,.fa-c .p:disabled{opacity:.45}.fa-q .fl{display:block;position:relative}.fa-q .fl input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}.fa-q .fl:focus-within{outline:3px solid #e9b44c;outline-offset:2px}
.fa-q .k,.fa-c .k{border:0;background:none;color:var(--sea);min-height:44px;padding:4px 0;font-size:15.5px;font-weight:600;text-decoration:underline}
.fa-q textarea,.fa-c input,.fa-c select{width:100%;box-sizing:border-box;font-size:18px;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font-family:inherit}
.fa-c{align-self:stretch;border:2px solid var(--sea);border-radius:18px;padding:16px}.fa-c h4{margin:0 0 6px;font-size:18px}.fa-c .t{font-size:30px;font-weight:800;color:var(--red);line-height:1.15;margin:6px 0}.fa-c .g{color:#1b7a45;font-weight:700;font-size:16px;margin:4px 0}.fa-c label{display:block;font-weight:700;font-size:16px;margin-top:12px}.fa-c label input,.fa-c label select{margin-top:5px;font-weight:500}.fa-c .p{margin-top:14px}.fa-c .er{color:var(--red);font-weight:700;margin:10px 0 0}.fa-c [hidden]{display:none}
.fa-plus{align-self:flex-start;max-width:92%;font-size:15px;font-weight:700;color:#1b7a45;padding:0 4px}.fa-112{display:block;text-align:center;background:var(--red);color:#fff!important;font-weight:800;font-size:19px;border-radius:14px;padding:15px;text-decoration:none!important}
#fa-inv{position:fixed;right:18px;bottom:18px;z-index:62;width:min(400px,calc(100vw - 24px));box-sizing:border-box;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-top:6px solid var(--red);border-radius:20px;box-shadow:0 18px 50px rgba(11,61,92,.35);padding:18px;font:17px/1.45 Fil,system-ui,sans-serif}#fa-inv[hidden]{display:none}
#fa-inv .r{display:flex;gap:14px;align-items:center}#fa-inv .fa-av{width:72px;height:72px;flex:none;border-radius:50%;box-shadow:0 0 0 3px var(--red)}#fa-inv b{font-size:20px;line-height:1.25}#fa-inv p{margin:12px 0 14px}#fa-inv button{width:100%;min-height:56px;border-radius:999px;border:0;background:var(--red);color:#fff;font:800 19px Fil,system-ui,sans-serif;cursor:pointer}#fa-inv button+button{background:none;color:var(--ink);min-height:46px;font-size:16px;font-weight:600;text-decoration:underline;margin-top:4px}
#fa-bubble{display:none!important}
@media(max-width:600px){#fa-chat{width:100vw;height:100dvh}#fa-inv{right:12px}}
body:has(#praticien.on) #fa-inv{display:none}@media(prefers-reduced-motion:no-preference){#fa-inv{animation:fa-in .35s ease-out}@keyframes fa-in{from{opacity:0;transform:translateY(16px)}}}`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:CSS}));
const btn=$('fa-chat-btn'),box=$('fa-chat'),msgs=$('fa-msgs'),form=$('fa-form'),inp=$('fa-in'),snd=$('fa-send');
$('fa-chips').remove();$('fa-title').textContent='Charlotte La Fleur';$('fa-sub').textContent=T.sub;inp.placeholder=T.ph;inp.setAttribute('aria-label',T.ph);snd.setAttribute('aria-label',T.send);$('fa-x').setAttribute('aria-label',T.close);$('fa-note').textContent=T.note;$('fa-wa').href='https://wa.me/33614905492?text='+encodeURIComponent(T.wa);btn.setAttribute('aria-label',T.lbl+' Charlotte');
const dvb=document.createElement('details');dvb.id='fa-dv';msgs.before(dvb);

/* ---------- règles de l'entretien : réponse -> soins ajoutés au devis, questions suivantes ---------- */
const THEMES=['manque','casse','prothese','implant','sourire','gencives','douleur'];
const START=[['m_ou'],['c_nb'],['p_type'],['i_quoi'],['s_quoi'],['g_quoi'],['d_urg']];
let S,back=[],files=[],busy=false;
const vierge=()=>({log:[{r:'a',t:T.hi}],todo:['th'],items:{},ans:[],seen:[],n:0,mode:'q'});
const KEY='fa-ch-'+L,save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
try{S=JSON.parse(sessionStorage.getItem(KEY))}catch(_){}if(!S||!S.log||!S.todo)S=vierge();
const add=(k,q)=>{S.items[k]=(S.items[k]||0)+q},next=(...a)=>S.todo.unshift(...a);
/* All-on-4 : un seul par mâchoire, même si le patient la cite deux fois */
const arc=(...m)=>{S.arc=[...new Set([...(S.arc||[]),...m])];S.items.ao4=S.arc.length};
const R={
 th:a=>{const o=a.slice().sort((x,y)=>(y===6)-(x===6)||x-y);next(...o.flatMap(i=>START[i]));S.th=a},
 d_urg:i=>{if(i===0){S.mode='urg';S.todo=[]}else{say(T.mal);if(S.th.length===1)add('bilan',1)}},
 m_ou:i=>next(...(i===0?['m_nb:h']:i===1?['m_nb:b']:['m_nb:h','m_nb:b']),'m_os'),
 m_nb:(i,k)=>{if(i<4){add('s1',i+1);add('s10',i+1)}else if(i===4)S.items.bilan=1;else arc(k.split(':')[1])},
 m_os:i=>{if(i===0)add('greffe',1)},
 c_nb:i=>{S.c=i+1;next('c_reste')},
 c_reste:i=>{const n=S.c;if(i===0||i===4)add('cour',n);if(i===1){add('s31',n);add('cour',n)}if(i===2)add('extr',n);if(i===2||i===3){add('s1',n);add('s10',n)}else next('c_mal')},
 c_mal:i=>{if(i===0)add('endo',S.c)},
 p_type:i=>{if(i===0)next('p_fixe');else if(i===3)S.items.bilan=1;else{S.p=i===1?'cour':'s10';next('p_nb')}},
 p_fixe:i=>{if(i===0)next('p_ou')},p_ou:i=>arc(...[['h'],['b'],['h','b']][i]),p_nb:i=>add(S.p,i+1),
 i_quoi:i=>{if(i<2)next('i_nb');if(i===2)S.items.s19=1},i_nb:i=>add('s10',i+1),
 s_quoi:i=>{if(i!==1)S.items.blanc=1;if(i>0)next('s_nb')},s_nb:i=>add('fac',[2,4,6,8,10,20][i]),
 g_quoi:i=>{S.items[i===1?'s41':'detart']=1},
 sante:i=>{if(i===0)next('sante_txt')},tabac:()=>{},acc:()=>{}};
const say=(t,x)=>S.log.push({r:'a',t,...x});
const qt=(k,tx)=>{const [id,x]=k.split(':');return tx.q[id][0].replace('{x}',x?tx[x]:'')};

/* ---------- devis ---------- */
const soin=k=>FA.soins.find(x=>x[0]===k),nom=k=>(/^s(9|10|11)$/.test(k)?FA.cat(k)+' : ':'')+soin(k)[1];
const lignes=(o=S.items)=>FA.soins.filter(x=>o[x[0]]).map(x=>({k:x[0],q:o[x[0]],n:nom(x[0]),p:x[3]*o[x[0]]}));
const somme=()=>lignes().reduce((a,x)=>a+x.p,0);
const total=()=>{const l=lignes(),s=somme();return s?FA.SX.fr+' '+FA.eur(s)+(l.some(x=>!x.p)?' + '+FA.SX.q.toLowerCase():''):FA.SX.q};
const liste=()=>'<ul>'+lignes().map(x=>`<li><span>${esc(x.n)} × ${x.q}</span><span>${x.p?FA.SX.fr+' '+FA.eur(x.p):FA.SX.q}</span></li>`).join('')+'</ul>';

/* ---------- affichage ---------- */
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])#(parcours|soins|services|simulateur|pays|configurateur|equipe|temoignages|faq|contact)\b/g,'$1<a href="#$2">#$2</a>').replace(/\+33 ?6 ?14 ?90 ?54 ?92/g,'<a href="https://wa.me/33614905492" target="_blank" rel="noopener">+33 6 14 90 54 92</a>');
const el=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;msgs.appendChild(d);return d};
function draw(jump){msgs.innerHTML='';let last=null,rep=null;S.log.forEach(m=>{const d=el(m.plus?'fa-plus':'fa-m '+(m.r==='u'?'fa-u':'fa-b'),m.r==='u'?esc(m.t):fmt(m.t));if(m.r==='u')last=d;if(m.ia)rep=d});
 const l=lignes(),o=dvb.open;dvb.innerHTML=l.length?`<summary><span>${T.dv}</span><b>${total()}</b></summary>${liste()}`:`<summary class="v" style="font-weight:500">${T.vide}</summary>`;dvb.open=o&&l.length>0;dvb.hidden=S.mode!=='q';
 let q=null;if(S.mode==='q')q=S.todo.length?question(S.todo[0]):fin();
 if(S.mode==='urg')el('',`<a class="fa-112" href="tel:112">${T.call}</a>`),q=pied(el('fa-q',''));
 if(S.mode==='libre'){q=el('fa-q',`<button type="button" class="p">${T.go}</button>`);q.firstChild.onclick=()=>{S.mode='q';if(!S.todo.length)S.todo=['th'];S.log.push({r:'u',t:T.go});save();draw()}}
 if(S.mode==='ok')q=pied(el('fa-q',''));
 save();const y=e=>e.offsetTop-msgs.offsetTop-12;let a=last?y(last):0;if(jump==='r'&&rep)a=y(rep);else if(jump==='q'&&last&&q)a=Math.min(y(q),Math.max(a,y(q)+q.offsetHeight+24-msgs.clientHeight));msgs.scrollTop=a;return q}
function pied(d,b){if(b&&back.length){const x=document.createElement('button');x.type='button';x.className='k';x.textContent=T.back;x.onclick=()=>{const p=back.pop();S=JSON.parse(p.s);files=p.f;draw('q')};d.appendChild(x)}
 if(!b||S.n>1){const y=document.createElement('button');y.type='button';y.className='k';y.textContent=T.again;y.onclick=()=>{S=vierge();back=[];files=[];draw('q')};d.appendChild(y)}return d}
function question(k){const id=k.split(':')[0],o=T.q[id].slice(1),d=el('fa-q',`<p>${esc(qt(k,T))}</p>`);
 if(id==='th'){d.insertAdjacentHTML('beforeend',`<small>${T.multi}</small>`+o.map((x,i)=>`<button type="button" data-i="${i}" ${i<7?'aria-pressed="false"':''}>${esc(x)}</button>`).join('')+`<button type="button" class="p" disabled>${T.next}</button>`);const go=d.querySelector('.p'),on=()=>[...d.querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.i);
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b===go)return repondre(on());const i=+b.dataset.i;if(i===7){S.log.push({r:'u',t:o[7]});say(T.libre);S.mode='libre';draw();inp.focus();return}if(b.dataset.i){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go.disabled=!on().length;if(on().length===1)go.scrollIntoView({block:'nearest',behavior:'smooth'})}};return d}
 if(id==='sante_txt'){d.insertAdjacentHTML('beforeend',`<textarea rows="4" maxlength="1500" placeholder="${esc(T.sph)}"></textarea><small>${T.why}</small><button type="button" class="p">${T.next}</button>`);const t=d.querySelector('textarea');t.setAttribute('aria-label',qt(k,T));t.value=S.sante||'';d.querySelector('.p').onclick=()=>{const v=t.value.trim();if(!v){t.focus();return}snap();S.sante=v;S.log.push({r:'u',t:v,prive:1});S.todo.shift();S.n++;draw('q')};return pied(d,1)}
 if(id==='doc'){d.insertAdjacentHTML('beforeend',`<small>${T.fh}</small>`+(files.length?`<div class="fa-plus">✓ ${T.fok}${files.map(f=>esc(f.name)).join(', ')}</div><button type="button" class="p">${T.next}</button>`:'')+(files.length<4?(matchMedia('(pointer:coarse)').matches?`<label class="fl${files.length?'':' p'}">${T.f1}<input type="file" accept="image/*" capture="environment"></label>`:'')+`<label class="fl${files.length||matchMedia('(pointer:coarse)').matches?'':' p'}">${files.length?T.f4:T.f2}<input type="file" accept="image/*,.pdf"></label>`:'')+(files.length?'':`<button type="button" class="no">${T.f3}</button>`));
  d.querySelectorAll('input').forEach(i=>i.onchange=()=>{const f=i.files[0];if(!f)return;if(f.size>10485760)say(T.fbig);else files=[...files,f];draw('q')});
  const ok=t=>{snap();S.log.push({r:'u',t});S.docs=files.length;S.todo.shift();S.n++;say(T.fin);draw('q')};const p=d.querySelector('button.p'),no=d.querySelector('.no');if(p)p.onclick=()=>ok(files.map(f=>f.name).join(', '));if(no)no.onclick=()=>ok(T.f3);return pied(d,1)}
 const num=/^\d+$/.test(o[0]);d.insertAdjacentHTML('beforeend',(num?'<div class="n">':'')+o.map((x,i)=>`<button type="button" data-i="${i}"${num&&!/^\d+$/.test(x)?' class="w"':''}>${esc(x)}</button>`).join('')+(num?'</div>':''));if(id==='sante')d.insertAdjacentHTML('beforeend',`<small>${T.why}</small>`);
 d.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)repondre(+b.dataset.i)});return pied(d,1)}
const snap=()=>{back.push({s:JSON.stringify(S),f:files});if(back.length>40)back.shift()};
function repondre(a,j){const k=S.todo[0],id=k.split(':')[0],o=T.q[id].slice(1),avant={...S.items};snap();S.todo.shift();
 const w=[].concat(a);S.log.push({r:'u',t:w.map(i=>o[i]).join(', ')});S.ans.push([k,w]);S.n++;
 if(id==='th')S.todo.push('sante','tabac','acc','doc');
 R[id](a,k);
 const neuf=FA.soins.map(x=>x[0]).filter(x=>(S.items[x]||0)>(avant[x]||0));
 neuf.filter(x=>T.i[x]&&!S.seen.includes(x)).forEach(x=>{S.seen.push(x);say(T.i[x])});
 if(neuf.length)say(T.plus+neuf.map(x=>nom(x)+' × '+(S.items[x]-(avant[x]||0))).join(', '),{plus:1});
 if(S.mode==='urg'){S.items={};say(T.urg)}
 draw(j||'q')}
function fin(){const l=lignes(),s=somme(),d=el('fa-c',`<h4>${T.dv}</h4>${l.length?`<div class="t">${total()}</div>${liste()}`:`<p>${T.etu}</p>`}${s>=3500?`<div class="g">✓ ${T.vol}</div>`:''}${s>=5000?`<div class="g">✓ ${T.hot}</div>`:''}${S.items.s1||S.items.ao4?`<small>${T.sej}</small>`:''}<div class="est">${T.ind}</div>
 <form><label>${T.nom}<input name="n" type="text" required autocomplete="name"></label><label>${T.tel}<input name="t" type="tel" required autocomplete="tel"></label><label>${T.mail}<input name="m" type="email" required autocomplete="email"></label><label>${T.pays}<select name="p">${$('c-pays').innerHTML}</select></label><p class="er" role="alert" hidden>${fmt(T.ko)}</p><button type="submit" class="p">${T.env}</button><small style="margin-top:10px">${esc((document.querySelector('#contactForm button+p')||{}).textContent||'')}</small></form>`);
 const f=d.querySelector('form');f.p.selectedIndex=$('c-pays').selectedIndex;
 f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('.p'),n=f.n.value.trim();b.disabled=true;b.textContent=T.enc;f.querySelector('.er').hidden=true;
  const F=TX.fr,rep=S.ans.map(([k,w])=>'- '+qt(k,F)+' '+w.map(i=>F.q[k.split(':')[0]][i+1]).join(', ')).join('\n'),ecrit=S.log.filter(m=>m.r==='u'&&m.libre).map(m=>'- '+m.t).join('\n').slice(-900);
  const msg='Devis préparé avec Charlotte : '+(l.length?total()+'\n'+l.map(x=>`- ${x.n} × ${x.q}`).join('\n'):'cas à étudier')+'\n\nRéponses du patient :\n'+rep+(ecrit?'\n\nMessages écrits par le patient :\n'+ecrit:'');
  let z={};try{z=await FA.envoyer({nom:n,tel:f.t.value.trim(),mail:f.m.value.trim(),pays:f.p.options[f.p.selectedIndex]?f.p.options[f.p.selectedIndex].text:'',sante:S.sante||'',files,msg,soins:l.map(x=>({id:x.k,q:x.q}))})}catch(_){}
  if(z.sent){S.mode='ok';S.sante='';S.log=S.log.filter(m=>!m.prive);say(z.perdus?T.fko:T.ok.replace('{n}',n));back=[];files=[];draw('q');msgs.scrollTop=msgs.scrollHeight}else{b.disabled=false;b.textContent=T.env;f.querySelector('.er').hidden=false}};
 return pied(d,1)}

/* ---------- messages écrits librement ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/ +/g,' ').trim();
async function ask(q){q=q.trim();if(!q||busy)return;inp.value='';inp.style.height='';const cur=S.mode==='q'&&S.todo[0],id=cur&&cur.split(':')[0],o=cur?T.q[id].slice(1):[];
 if(cur&&id!=='th'){const i=o.findIndex(x=>norm(x)===norm(q));if(i>=0)return repondre(i)}
 busy=true;snd.disabled=true;S.log.push({r:'u',t:q,libre:1});draw();const ty=el('fa-typing','<i></i><i></i><i></i>');msgs.scrollTop=msgs.scrollHeight;let j={};
 try{const c=new AbortController(),to=setTimeout(()=>c.abort(),30000);const m=S.log.filter(x=>!x.plus&&!x.prive).slice(-9).map(x=>({role:x.r==='u'?'user':'assistant',content:x.t}));
  if(cur)m[m.length-1].content='[Question en cours : '+qt(cur,T)+(o.length?' Réponses : '+o.map((x,i)=>(i+1)+') '+x).join(' '):'')+']\n'+q;
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lang:L,messages:m}),signal:c.signal});clearTimeout(to);if(r.ok)j=await r.json()}catch(_){}
 ty.remove();busy=false;snd.disabled=false;
 let n=+j.choix;if(!n&&cur&&id!=='th'){const i=o.findIndex(x=>/^(oui|non|yes|no|ja|nein|nee|si)$/.test(norm(x))&&(norm(q)+' ').startsWith(norm(x)+' '));if(i>=0)n=i+1}const th=(j.themes||[]).map(x=>THEMES.indexOf(x)).filter(x=>x>=0);say(j.reply||(n||th.length?T.dv+' :':T.err),{ia:1});
 if(cur&&id!=='th'&&n>=1&&n<=o.length){repondre(n-1,'r');return}
 if(th.length&&(id==='th'||S.mode==='libre')){S.mode='q';S.todo=['th'];repondre([...new Set(th)],'r');return}
 draw()}

/* ---------- ouverture et invitation ---------- */
const inv=document.createElement('div');inv.id='fa-inv';inv.hidden=true;inv.setAttribute('role','dialog');inv.setAttribute('aria-label',T.inv);inv.innerHTML=`<div class="r">${btn.querySelector('svg').outerHTML.replace(/fa-av-(c|bg)/g,'fa-iv-$1')}<b>${T.inv}</b></div><p>${T.inv2}</p><button type="button">${T.oui}</button><button type="button">${T.non}</button>`;document.body.appendChild(inv);
let init=false;
function open(o){inv.hidden=true;box.classList.toggle('open',o);document.body.classList.toggle('fa-lock',o&&innerWidth<=600);btn.style.display=o&&innerWidth<=600?'none':'';btn.setAttribute('aria-expanded',o);if(o){vu();if(!init){init=true;draw('q')}}}
const vu=()=>{try{sessionStorage.setItem('fa-inv','1')}catch(_){}};
inv.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{vu();inv.hidden=true;if(!i)open(true);else btn.style.display=''});
btn.addEventListener('click',()=>open(!box.classList.contains('open')));$('fa-x').addEventListener('click',()=>open(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.classList.contains('open'))open(false)});
msgs.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&innerWidth<=600)open(false)});
form.addEventListener('submit',e=>{e.preventDefault();ask(inp.value)});inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask(inp.value)}});inp.addEventListener('input',()=>{inp.style.height='';inp.style.height=Math.min(inp.scrollHeight,110)+'px'});
const sb=document.querySelector('.simbar');if(sb&&'IntersectionObserver'in window)new IntersectionObserver(es=>es.forEach(x=>btn.classList.toggle('up',x.isIntersecting&&getComputedStyle(sb).display!=='none'))).observe(sb);
let deja=false;try{deja=!!sessionStorage.getItem('fa-inv')}catch(_){}
if(!deja)setTimeout(()=>{if(box.classList.contains('open')||location.hash==='#praticien'||location.hash==='#contact')return;inv.hidden=false;btn.style.display='none';
 const place=()=>{if(inv.hidden)return;const c=$('fa-ck'),a=c&&c.getBoundingClientRect(),b=inv.getBoundingClientRect(),h=a&&a.height&&a.right>b.left?innerHeight-a.top:0;inv.style.bottom=(h?h+10:18)+'px';setTimeout(place,500)};place()},1500);
window.Charlotte={ouvrir:()=>open(true)};
})();
