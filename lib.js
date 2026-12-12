/* Étiquettes des cellules pour les tableaux empilés sur mobile */
if(typeof MutationObserver!=="undefined")new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
/* Dictionnaire des comptes (PCG) et petites fonctions de mise en forme utilisées par les fichiers de contenu. */
window.CHAPTERS = [];
window.ACC = {
'101':'Capital','1011':'Capital souscrit – non appelé','1012':'Capital souscrit – appelé, non versé','1013':'Capital souscrit – appelé, versé',
'104':'Primes liées au capital','1041':"Primes d'émission",'1044':"Primes de conversion d'obligations en actions",'1045':"Bons de souscription d'actions",
'106':'Réserves','1061':'Réserve légale','1063':'Réserves statutaires','1068':'Autres réserves',
'109':'Actionnaires : capital souscrit – non appelé','110':'Report à nouveau (solde créditeur)','119':'Report à nouveau (solde débiteur)','120':"Résultat de l'exercice (bénéfice)",'129':"Résultat de l'exercice (perte)",
'131':"Subventions d'équipement",'138':"Autres subventions d'investissement",'139':"Subventions d'investissement inscrites au compte de résultat",
'145':'Amortissements dérogatoires',
'15':'Provisions pour risques et charges','151':'Provisions pour risques','1511':'Provisions pour litiges','1512':'Provisions pour garanties données aux clients','1515':'Provisions pour pertes de change','1518':'Autres provisions pour risques','1572':'Provisions pour gros entretien ou grandes révisions','1581':'Provisions pour remise en état',
'16':'Emprunts et dettes assimilées','161':'Emprunts obligataires convertibles','163':'Autres emprunts obligataires','164':'Emprunts auprès des établissements de crédit','1688':'Intérêts courus','169':'Primes de remboursement des obligations',
'20':'Immobilisations incorporelles','201':"Frais d'établissement",'203':'Frais de développement','205':'Concessions, brevets, licences, logiciels','207':'Fonds commercial',
'21':'Immobilisations corporelles','211':'Terrains','213':'Constructions','215':'Installations techniques, matériel et outillage industriels','2154':'Matériel industriel','2155':'Outillage industriel','218':'Autres immobilisations corporelles','2182':'Matériel de transport','2183':'Matériel de bureau et informatique','2184':'Mobilier',
'23':'Immobilisations en cours',
'28':'Amortissements des immobilisations','280':'Amortissements des immobilisations incorporelles','2805':'Amort. des concessions, brevets, logiciels','281':'Amortissements des immobilisations corporelles','2815':'Amort. des installations techniques, matériel et outillage','28154':'Amort. du matériel industriel','28155':"Amort. de l'outillage industriel",'2818':'Amort. des autres immobilisations corporelles','28182':'Amort. du matériel de transport','28183':'Amort. du matériel de bureau et informatique','28184':'Amort. du mobilier',
'29':'Dépréciations des immobilisations','2905':'Dépréciation des concessions, brevets, logiciels','2915':'Dépréciation des installations techniques, matériel et outillage',
'31':'Matières premières','33':'En-cours de production de biens','35':'Stocks de produits','355':'Produits finis','37':'Stocks de marchandises',
'39':'Dépréciations des stocks et en-cours','391':'Dépréciation des matières premières','395':'Dépréciation des stocks de produits','3955':'Dépréciation des produits finis','397':'Dépréciation des stocks de marchandises',
'401':'Fournisseurs','403':'Fournisseurs – effets à payer','404':"Fournisseurs d'immobilisations",'4081':'Fournisseurs – factures non parvenues','4084':"Fournisseurs d'immobilisations – factures non parvenues",
'411':'Clients','413':'Clients – effets à recevoir','416':'Clients douteux ou litigieux','4181':'Clients – factures à établir',
'444':'État – impôt sur les bénéfices','44551':'TVA à décaisser','44562':'TVA déductible sur immobilisations','44566':'TVA déductible sur autres biens et services','44567':'Crédit de TVA à reporter','44571':'TVA collectée','44586':'TVA sur factures non parvenues','44587':'TVA sur factures à établir',
'4561':"Associés – comptes d'apport en société",'4562':'Apporteurs – capital appelé, non versé','4563':'Associés – versements reçus sur augmentation de capital','457':'Associés – dividendes à payer',
'462':"Créances sur cessions d'immobilisations",'467':'Autres comptes débiteurs ou créditeurs','471':"Compte d'attente (obligataires – souscription)",'476':'Différences de conversion – Actif','477':'Différences de conversion – Passif',
'4816':"Frais d'émission des emprunts",'486':"Charges constatées d'avance",'487':"Produits constatés d'avance",
'491':'Dépréciation des comptes clients',
'512':'Banque','5113':"Effets à l'encaissement",'5114':"Effets à l'escompte",'53':'Caisse',
'601':'Achats de matières premières','6031':'Variation des stocks de matières premières','6037':'Variation des stocks de marchandises','6061':'Fournitures non stockables (eau, énergie)','607':'Achats de marchandises',
'612':'Redevances de crédit-bail','613':'Locations','615':'Entretien et réparations','616':"Primes d'assurance",'617':'Études et recherches','618':'Divers (documentation, séminaires…)','622':"Rémunérations d'intermédiaires et honoraires",'6226':'Honoraires','6228':'Divers (dont formation externe)','627':'Services bancaires et assimilés',
'641':'Rémunérations du personnel','654':'Pertes sur créances irrécouvrables',
'661':"Charges d'intérêts",'6611':'Intérêts des emprunts et dettes','665':'Escomptes accordés','666':'Pertes de change',
'675':"Valeurs comptables des éléments d'actif cédés",
'6811':'Dot. aux amortissements des immobilisations','68112':'Dot. aux amort. des immobilisations corporelles','6812':"Dot. aux amort. des charges d'exploitation à répartir",'6815':"Dot. aux provisions d'exploitation",'6816':'Dot. aux dépréciations des immobilisations','6817':'Dot. aux dépréciations des actifs circulants',
'6861':'Dot. aux amort. des primes de remboursement des obligations','6865':'Dot. aux provisions financières','6875':'Dot. aux provisions exceptionnelles','6876':'Dot. aux dépréciations exceptionnelles','68725':'Dot. aux amortissements dérogatoires',
'695':'Impôts sur les bénéfices',
'701':'Ventes de produits finis','706':'Prestations de services','707':'Ventes de marchandises','713':'Variation des stocks (en-cours, produits)','7135':'Variation des stocks de produits',
'72':'Production immobilisée','721':'Production immobilisée – immobilisations incorporelles','722':'Production immobilisée – immobilisations corporelles',
'765':'Escomptes obtenus','766':'Gains de change','775':"Produits des cessions d'éléments d'actif",'777':"Quote-part des subventions d'investissement virée au résultat",
'7815':"Reprises sur provisions d'exploitation",'7816':'Reprises sur dépréciations des immobilisations','7817':'Reprises sur dépréciations des actifs circulants','786':'Reprises financières sur provisions et dépréciations','7865':'Reprises sur provisions financières','7875':'Reprises sur provisions exceptionnelles','78725':'Reprises sur amortissements dérogatoires','791':"Transferts de charges d'exploitation"
};
window.accName = function(c){c=String(c||'').trim();for(let k=c.length;k>=2;k--){const n=ACC[c.slice(0,k)];if(n)return n}return ''};
window.fmt = function(n){if(typeof n==='string')return n;if(n==null||isNaN(n))return '';const r=Math.round(n*100)/100;return r.toLocaleString('fr-FR',{minimumFractionDigits:Number.isInteger(r)?0:2,maximumFractionDigits:2})};
/* Écriture au journal. blocs = [{d:'date', L:[[compte, débit, crédit, intitulé?]], lib:'libellé'}] */
window.J = function(...blocs){
  let h='<div class="tw"><table class="jr"><thead><tr><th>Compte</th><th>Intitulé</th><th class="n">Débit</th><th class="n">Crédit</th></tr></thead><tbody>';
  for(const b of blocs){
    if(b.d)h+=`<tr class="dt"><td colspan="4">${b.d}</td></tr>`;
    const D=b.L.filter(l=>l[1]),C=b.L.filter(l=>!l[1]);
    for(const l of D)h+=`<tr><td>${l[0]}</td><td>${l[3]||accName(l[0])}</td><td class="n">${fmt(l[1])}</td><td></td></tr>`;
    for(const l of C)h+=`<tr class="cr"><td>${l[0]}</td><td>${l[3]||accName(l[0])}</td><td></td><td class="n">${fmt(l[2])}</td></tr>`;
    if(b.lib)h+=`<tr class="lib"><td></td><td colspan="3">${b.lib}</td></tr>`;
  }
  return h+'</tbody></table></div>';
};
/* Tableau simple : en-têtes + lignes ; les nombres sont formatés et alignés à droite. */
window.T = function(head,rows,cls){
  const nc=head.map((_,j)=>rows.some(r=>typeof r[j]==='number'));
  const c=(v,j)=>`<td${nc[j]?' class="n"':''}>${typeof v==='number'?fmt(v):v}</td>`;
  return `<div class="tw"><table class="${cls||''}"><thead><tr>${head.map((x,i)=>`<th${nc[i]?' class="n"':''}>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c).join('')}</tr>`).join('')}</tbody></table></div>`;
};
