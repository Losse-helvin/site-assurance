import { trackEvent } from './tracking.js';

const demoNotice = `<aside class="demo-notice" role="note"><strong>Parcours en mode démonstration.</strong> La connexion à HelloLead, le traitement des données et les mentions de confidentialité restent à valider. N’entrez pas de coordonnées réelles : aucune demande n’est transmise depuis cette version.</aside>`;

function field(name, label, attrs = '') {
  return `<div class="field"><label for="${name}">${label}</label><input id="${name}" name="${name}" ${attrs}></div>`;
}

function getContext() {
  const params = new URLSearchParams(location.search);
  return {
    need: params.get('besoin') || '',
    activity: params.get('metier') || '',
    kind: location.pathname.includes('rappel') ? 'callback' : location.pathname.includes('/devis') ? 'quote' : 'diagnostic'
  };
}

export function mountLeadForm(container) {
  const context = getContext();
  trackEvent('form_open', { form_name: context.kind, page_path: location.pathname });
  container.innerHTML = `<div class="form-layout"><div class="form-intro"><p class="eyebrow">${context.kind === 'callback' ? 'Être rappelé' : 'Parcours d’orientation'}</p><h2>${context.kind === 'callback' ? 'Préparer une demande de rappel' : 'Faisons le point sur votre besoin'}</h2><p>Un parcours en plusieurs étapes, avec les informations utiles à votre situation. Les offres et leurs conditions sont déterminées par les assureurs partenaires.</p>${demoNotice}</div><form class="lead-form" novalidate data-form-kind="${context.kind}"><div class="form-progress"><span class="form-step-label">Étape 1 sur 4</span><div class="progress-track"><span></span></div></div><div class="form-errors" aria-live="polite"></div><div class="form-fields"></div><div class="form-actions"><button class="button button-quiet back-button" type="button" hidden>Retour</button><button class="button button-primary next-button" type="button">Continuer <span aria-hidden="true">→</span></button></div><p class="form-privacy">Les données sont conservées uniquement dans cette page pendant la démonstration ; aucune requête réseau n’est envoyée.</p></form></div>`;

  const form = container.querySelector('form');
  const fields = form.querySelector('.form-fields');
  const label = form.querySelector('.form-step-label');
  const progress = form.querySelector('.progress-track span');
  const errorBox = form.querySelector('.form-errors');
  const back = form.querySelector('.back-button');
  const next = form.querySelector('.next-button');
  const data = { need: context.need, activity: context.activity };
  let step = 0;
  let started = false;

  const contactStep = {
    title: 'Vos coordonnées',
    html: `${field('contact-name', 'Votre nom', 'type="text" autocomplete="name" maxlength="100" required')} ${field('company', 'Entreprise (facultatif)', 'type="text" autocomplete="organization" maxlength="120"')} ${field('email', 'Adresse e-mail', 'type="email" autocomplete="email" maxlength="254" required')} ${field('phone', 'Téléphone', 'type="tel" autocomplete="tel" inputmode="tel" maxlength="25" required placeholder="06 12 34 56 78"')}<label class="check-row consent-row"><input type="checkbox" name="consent" required><span>J’accepte d’être recontacté au sujet de ma demande. Le texte définitif sur les destinataires, la transmission aux partenaires et mes droits reste à valider avant mise en service.</span></label>`
  };
  const steps = context.kind === 'callback' ? [
    { title: 'Votre rappel', html: `<div class="field"><label for="need">Quel sujet souhaitez-vous aborder ?</label><select id="need" name="need" required><option value="">Choisir un sujet</option><option>Assurance de mon activité</option><option>Protection sociale</option><option>Assurance des locaux</option><option>Épargne ou retraite</option><option>Autre / à préciser</option></select></div><div class="field"><label for="availability">Quand souhaitez-vous être recontacté ?</label><select id="availability" name="availability" required><option value="">Choisir une préférence</option><option>Au plus tôt</option><option>En matinée</option><option>Dans l’après-midi</option><option>Je ne sais pas encore</option></select></div>` },
    contactStep
  ] : [
    {
      title: 'Votre activité',
      html: `${field('activity', 'Quelle est votre activité professionnelle ?', 'type="text" autocomplete="organization-title" maxlength="120" required placeholder="Ex. conseil, commerce, bâtiment"')}<div class="field"><label for="need">Quel sujet souhaitez-vous étudier ?</label><select id="need" name="need" required><option value="">Choisir un besoin</option><option>Responsabilité civile professionnelle</option><option>Multirisque professionnelle</option><option>Locaux professionnels</option><option>Construction</option><option>Véhicules professionnels</option><option>Protection sociale individuelle</option><option>Protection sociale collective</option><option>Épargne ou retraite</option><option>Je ne sais pas encore</option></select></div>`
    },
    {
      title: 'Votre entreprise',
      html: `<div class="field"><label for="status">Votre situation</label><select id="status" name="status" required><option value="">Sélectionner</option><option>En création</option><option>Micro-entreprise / indépendant</option><option>Société</option><option>Association</option><option>Autre</option></select></div><div class="field"><label for="size">Taille de l’entreprise</label><select id="size" name="size" required><option value="">Sélectionner</option><option>Je suis seul</option><option>2 à 9 personnes</option><option>10 à 49 personnes</option><option>50 à 249 personnes</option><option>250 personnes ou plus</option><option>Je ne sais pas</option></select></div><div class="field"><label for="location-type">Avez-vous un local professionnel à assurer ?</label><select id="location-type" name="locationType"><option value="">Non concerné / à préciser</option><option>Local commercial</option><option>Bureaux</option><option>Entrepôt</option><option>Usine ou local industriel</option><option>Plusieurs établissements</option></select></div>`
    },
    {
      title: 'Votre besoin',
      html: `<fieldset class="field fieldset"><legend>Quels éléments souhaitez-vous examiner ?</legend><label class="check-row"><input type="checkbox" name="topics" value="activité"> Mon activité et mes responsabilités</label><label class="check-row"><input type="checkbox" name="topics" value="locaux"> Mes locaux ou équipements</label><label class="check-row"><input type="checkbox" name="topics" value="salariés"> La protection de mes salariés</label><label class="check-row"><input type="checkbox" name="topics" value="dirigeant"> Ma protection en tant que dirigeant</label></fieldset><div class="field"><label for="timing">Échéance ou date souhaitée (facultatif)</label><input id="timing" name="timing" type="date"></div><div class="field"><label for="details">Précision utile (facultatif)</label><textarea id="details" name="details" rows="3" maxlength="500" placeholder="N’indiquez aucune donnée sensible."></textarea></div>`
    },
    {
      title: 'Vos coordonnées',
      html: `${field('contact-name', 'Votre nom', 'type="text" autocomplete="name" maxlength="100" required')} ${field('company', 'Entreprise (facultatif)', 'type="text" autocomplete="organization" maxlength="120"')} ${field('email', 'Adresse e-mail', 'type="email" autocomplete="email" maxlength="254" required')} ${field('phone', 'Téléphone', 'type="tel" autocomplete="tel" inputmode="tel" maxlength="25" required placeholder="06 12 34 56 78"')}<label class="check-row consent-row"><input type="checkbox" name="consent" required><span>J’accepte d’être recontacté au sujet de ma demande. Le texte définitif sur les destinataires, la transmission aux partenaires et mes droits reste à valider avant mise en service.</span></label>`
    }
  ];

  function renderStep() {
    const current = steps[step];
    label.textContent = `Étape ${step + 1} sur ${steps.length} — ${current.title}`;
    progress.style.width = `${((step + 1) / steps.length) * 100}%`;
    fields.innerHTML = current.html;
    for (const [key, value] of Object.entries(data)) {
      const input = form.elements.namedItem(key);
      if (input && typeof value === 'string') {
        if (input.tagName === 'SELECT' && value && ![...input.options].some(option => option.value === value)) {
          const option = document.createElement('option'); option.value = value; option.textContent = value; option.selected = true; input.add(option, 1);
        }
        input.value = value;
      }
    }
    back.hidden = step === 0;
    next.innerHTML = step === steps.length - 1 ? 'Terminer la démonstration <span aria-hidden="true">→</span>' : 'Continuer <span aria-hidden="true">→</span>';
    errorBox.textContent = '';
    if (step === 0 && !started) { started = true; trackEvent('form_start', { form_name: context.kind, step_number: 1 }); }
  }

  function saveStep() {
    for (const el of fields.querySelectorAll('input, select, textarea')) {
      if (el.type === 'checkbox') {
        if (el.name === 'topics') data.topics = [...form.querySelectorAll('[name="topics"]:checked')].map(x => x.value);
        else data[el.name] = el.checked;
      } else if (el.name) data[el.name] = el.value;
    }
  }

  function validStep() {
    errorBox.textContent = '';
    for (const el of fields.querySelectorAll('[required]')) {
      if (el.type === 'checkbox' ? !el.checked : !el.value.trim()) {
        el.focus();
        errorBox.textContent = 'Complétez les champs obligatoires pour continuer.';
        trackEvent('form_error', { form_name: context.kind, step_number: step + 1 });
        return false;
      }
      if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) {
        el.focus(); errorBox.textContent = 'Vérifiez le format de votre adresse e-mail.'; trackEvent('form_error', { form_name: context.kind, step_number: step + 1 }); return false;
      }
      if (el.type === 'tel' && !/^(?:(?:\+|00)33\s?|0)[1-9](?:[ .-]?\d{2}){4}$/.test(el.value.trim())) {
        el.focus(); errorBox.textContent = 'Saisissez un numéro de téléphone français valide.'; trackEvent('form_error', { form_name: context.kind, step_number: step + 1 }); return false;
      }
    }
    return true;
  }

  next.addEventListener('click', () => {
    if (!validStep()) return;
    saveStep();
    trackEvent('form_step_validated', { form_name: context.kind, step_number: step + 1 });
    if (step < steps.length - 1) {
      step += 1;
      renderStep();
      fields.querySelector('input, select, textarea')?.focus();
      return;
    }
    // CRM endpoint is not configured. Never present this local action as a successful lead submission.
    next.disabled = true;
    next.textContent = 'Connexion CRM non configurée';
    errorBox.classList.add('form-blocked');
    errorBox.textContent = 'Demande non transmise : la connexion sécurisée au CRM et les mentions de confidentialité ne sont pas encore configurées. Aucune donnée n’a été envoyée. Vous pouvez fermer cette page ou revenir plus tard.';
  });
  back.addEventListener('click', () => { saveStep(); step = Math.max(0, step - 1); renderStep(); });
  form.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') { event.preventDefault(); next.click(); }
  });
  renderStep();
}
