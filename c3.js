CHAPTERS.push({
id:'ch3',n:3,title:'Capitaux propres',
sub:'Apports et libération du capital, augmentation de capital, IS et affectation du résultat, subventions d’investissement, provisions, risque de change',

fiche:[
{id:'vue',h:'Ce que la société doit à ses associés',b:`
${T(['Élément','Comptes','Origine'],[
['Capital','101 (1011, 1012, 1013)','Apports, à la <b>valeur nominale</b>'],
['Primes liées au capital','104 (1041, 1044…)','Supplément payé au-delà du nominal'],
['Réserves','106 (1061 légale, 1063 statutaires, 1068 autres)','Bénéfices passés non distribués'],
['Report à nouveau','110 créditeur / 119 débiteur','Reliquat en attente / pertes non apurées'],
['Résultat','120 bénéfice / 129 perte','Résultat de l’exercice'],
['Subventions d’investissement','131, 138, 139','Aides publiques pour investir'],
['Provisions réglementées','14x (145 dérogatoire)','Origine fiscale']],'stack')}
<div class="trap">Les <b>provisions pour risques et charges (15x)</b> ne sont <b>pas</b> des capitaux propres : rubrique à part, entre capitaux propres et dettes. Seules les provisions <b>réglementées (14x)</b> sont en capitaux propres.</div>
<p>Création : statuts, immatriculation au <b>RCS</b> (personnalité morale), formalités. <b class="k">Capital minimum</b> : SA et SCA <b class="k">37 000 €</b> ; SARL, EURL, SAS, SNC, SCS : pas de minimum légal.</p>`},
{id:'apports',h:'Apports : souscrire, appeler, libérer',b:`
${T(['Apport','Exemple','Libération'],[['Numéraire','Argent','Partielle possible'],['Nature','Fonds de commerce, véhicule, brevet','<b class="k">Toujours intégrale</b> dès la souscription'],['Industrie','Savoir-faire, travail','Donne des parts, mais pas de capital social']],'stack')}
<p>Apport <b>pur et simple</b> : rémunéré uniquement en titres. Apport <b>à titre onéreux</b> : la société reprend aussi des dettes de l’apporteur, qui n’est rémunéré que pour l’<b class="k">apport net</b> (actif − dettes reprises).</p>
${T(['Forme','Minimum libéré à la constitution','Solde'],[['SA','<b class="k">1/2</b> du nominal des actions de numéraire','dans les <b>5 ans</b>'],['SARL','<b class="k">1/5</b> du nominal des parts','dans les <b>5 ans</b>']])}
${T(['Compte','Signification','Bilan'],[
['1011 → 1012 → 1013','Capital non appelé → appelé non versé → appelé versé (le total reste égal au capital)','Passif'],
['<b class="k">109</b>','Actionnaires : capital souscrit non appelé','<b>Tout en haut de l’actif</b>'],
['4561','Associés – comptes d’apport (promesse)','Actif'],
['4562','Apporteurs – capital appelé, non versé','Actif'],
['<b class="k">4563</b>','Versements reçus sur augmentation de capital','<b>Dette</b> provisoire']],'stack')}
<p><b>Exemple</b> : SA Alpha, 10 000 actions de 10 € ; 2 000 rémunèrent un véhicule (20 000) ; 8 000 de numéraire libérées de moitié. Appelé = 40 000 + 20 000 = 60 000 ; non appelé = 40 000.</p>
${J({d:'a) Promesse',L:[['4561',100000,0],['1011',0,100000]]},{d:'b) Appel',L:[['109',40000,0],['4562',60000,0],['4561',0,100000]]},{L:[['1011',60000,0],['1012',0,60000]]},{d:'c) Réalisation',L:[['2182',20000,0],['512',40000,0],['4562',0,60000]]},{L:[['1012',60000,0],['1013',0,60000]]})}
<p>Bilan : actif 109 40 000 + véhicule 20 000 + banque 40 000 = passif capital 100 000 (dont versé 60 000). Appel du solde (dans les 5 ans) : 4562 / 109 et 1011 / 1012 ; versement : 512 / 4562 et 1012 / 1013.</p>
<p><b>Apport à titre onéreux</b> : fonds de commerce 60 000, emprunt repris 10 000 → titres pour 50 000.</p>
${J({L:[['207',60000,0],['164',0,10000],['4562',0,50000]]})}`},
{id:'augm',h:'Augmentation de capital : la prime protège les anciens actionnaires',b:`
<p><b>Condition</b> : le <b class="k">capital ancien doit être intégralement libéré</b> avant une augmentation en numéraire. Le capital = valeur nominale (art. 311-1). <b class="k">Prime d’émission = prix d’émission − valeur nominale</b> : elle compense l’enrichissement que les nouveaux actionnaires obtiendraient gratuitement sur les réserves accumulées.</p>
<div class="key"><b>Libération minimale (SA)</b> : <b class="k">1/4 du nominal</b> + <b class="k">totalité de la prime</b> ; apports en nature intégralement.</div>
<p><b>Exemple</b> : 2 000 actions, nominal 10, prix 15, libération minimale. Nominal 20 000 ; prime 10 000 ; nominal libéré 5 000 ; non libéré 15 000 ; fonds reçus 15 000.</p>
${J({d:'Certificat du dépositaire',L:[['512',15000,0],['4563',0,15000]],lib:'Dette tant que l’augmentation n’est pas définitive'},{d:'Augmentation définitive',L:[['109',15000,0],['4563',15000,0],['1011',0,15000],['1013',0,5000],['1041',0,10000]]})}
<p><b>Par incorporation de réserves</b> (104, 106, 110, 120) : simple reclassement <b>au sein des capitaux propres</b>, <b class="k">sans effet sur le résultat ni sur la trésorerie</b>. On crédite directement 1013. Modalités : actions gratuites ou élévation du nominal. L’actionnaire ne s’enrichit pas ; le titre devient plus liquide ; les réserves sont « sanctuarisées » au profit des créanciers.</p>
${J({L:[['1041',35000,0],['1063',20000,0],['1068',5000,0],['110',40000,0],['1013',0,100000]],lib:'Exemple du cours'})}`},
{id:'is',h:'Impôt sur les sociétés : acomptes, charge, solde',b:`
<p>4 <b>acomptes</b> dans l’année (444 débité = créance) ; à la clôture, <b>IS dû</b> : 695 / 444. Solde du 444 créditeur = reste à payer (au plus tard le 15 du 4e mois) ; débiteur = trop versé.</p>
<div class="note">Taux du cours (anciens) : 33 ⅓ % et 15 % sur 38 120 €. Taux en vigueur : 25 % et 15 % sur 42 500 € pour les PME éligibles. <b>En CC, applique toujours le taux de l’énoncé.</b></div>
${J({d:'Chaque acompte',L:[['444',12000,0],['512',0,12000]]},{d:'31/12',L:[['695',50000,0],['444',0,50000]],lib:'150 000 × 33 ⅓ %'},{d:'N+1',L:[['444',2000,0],['512',0,2000]],lib:'Solde : 50 000 − 4 × 12 000'})}`},
{id:'affect',h:'Affectation du résultat : un ordre à respecter',b:`
<p>L’<b>AGO</b> affecte le bénéfice de N en N+1, dans les 6 mois de la clôture. D’ici là il reste en 120.</p>
<ol><li><b>Apurer le report à nouveau débiteur</b> (119).</li>
<li><b class="k">Réserve légale</b> (art. L232-10) : au moins <b>5 % du bénéfice diminué des pertes antérieures</b>, tant que la RL est <b>inférieure à 10 % du capital social</b> (dotation plafonnée).</li>
<li>Réserves statutaires (1063).</li>
<li><b class="k">Premier dividende</b> (intérêt statutaire, L232-16) : sur le <b>capital libéré et non remboursé</b>, avec <b>prorata temporis</b> si libération en cours d’année.</li>
<li>Réserves facultatives (1068).</li>
<li><b>Superdividende</b>, souvent arrondi par action.</li>
<li>Reliquat en <b>report à nouveau créditeur</b> (110).</li></ol>
<div class="key"><b>Bénéfice distribuable</b> (L232-11) = bénéfice − pertes antérieures − dotations aux réserves obligatoires + report à nouveau bénéficiaire. Interdiction de distribuer tant que les frais de constitution ne sont pas amortis (L232-9), ni les frais d’établissement et de développement sauf réserves libres suffisantes.</div>
<p><b>Exemple</b> : capital 100 000 (10 000 actions libérées), RL 8 000, RAN débiteur 3 000, bénéfice 50 000, intérêt statutaire 5 %, réserve facultative 15 000, dividende arrondi à 2,50 €.</p>
${T(['Étape','Calcul','Montant'],[['Apurement du RAN','',3000],['Réserve légale','5 % × 47 000 = 2 350, plafonnée à 10 000 − 8 000',2000],['Bénéfice distribuable','50 000 − 3 000 − 2 000',45000],['Premier dividende','5 % × 100 000',5000],['Réserve facultative','',15000],['Superdividende','2,50 × 10 000 − 5 000',20000],['Report à nouveau','45 000 − 5 000 − 15 000 − 20 000',5000]])}
${J({d:'Date de l’AG',L:[['120',50000,0],['119',0,3000],['1061',0,2000],['1068',0,15000],['457',0,25000],['110',0,5000]]},{d:'Mise en paiement',L:[['457',25000,0],['512',0,25000]]})}`},
{id:'subv',h:'Subventions d’investissement : le produit suit l’amortissement',b:`
<p>Subvention pour acquérir ou créer une immobilisation (<b>131</b> équipement) ou financer une activité à long terme (<b>138</b>). Option : produit exceptionnel immédiat, ou <b>capitaux propres puis reprise étalée</b> (méthode étudiée), pour respecter le rattachement.</p>
<div class="key"><b>Rythme de reprise (art. 312-1)</b> : bien <b>amortissable</b> → même durée et même rythme que l’amortissement ; <b>non amortissable</b> (terrain) → durée d’<b>inaliénabilité</b>, à défaut <b class="k">1/10 par an</b>.</div>
<p>131 reste au montant initial ; <b>139</b> (débiteur) cumule les reprises ; contrepartie <b>777</b>. Au bilan : 131 − 139.</p>
${J({d:'1/01/N',L:[['512',50000,0],['131',0,50000]],lib:'Réception : bien de 100 000, 5 ans'},{d:'31/12/N à N+4',L:[['139',10000,0],['777',0,10000]],lib:'50 000 / 5'},{d:'31/12/N+4',L:[['131',50000,0],['139',0,50000]],lib:'Solde des comptes'})}
<p><b>Cession avant la fin</b> : la fraction non reprise est virée d’un coup en 777, puis on solde 131 / 139.</p>
${J({d:'Cession fin N+2',L:[['139',20000,0],['777',0,20000]]},{L:[['131',50000,0],['139',0,50000]]})}`},
{id:'prov',h:'Provisions : obligation, sortie probable, montant incertain',b:`
${T(['Notion','Définition PCG','Traitement'],[
['Passif (321-1)','Obligation envers un tiers, sortie de ressources <b>probable ou certaine</b>, sans contrepartie équivalente',''],
['Dette (321-4)','Échéance <b>et</b> montant fixés précisément','Bilan'],
['<b class="k">Provision</b> (321-5)','Échéance <b>ou</b> montant <b>non fixés précisément</b>','Bilan (15x)'],
['<b class="k">Passif éventuel</b> (321-6)','Obligation potentielle, ou sortie <b>non probable</b>','<b>Annexe</b> seulement']],'stack')}
<p>Arbre : obligation à la clôture ? → sortie probable ? → montant fiable ? → précis : dette, sinon provision. Constitution : <b>68_5 / 15_</b> (6815, 6865, 6875) ; reprise : <b>15_ / 78_5</b> (7815, 7865, 7875). Réexamen à chaque clôture.</p>
<div class="key"><b>Évaluation (323-2)</b> : meilleure estimation. <b>Grand nombre</b> d’obligations similaires (garanties) → raisonnement sur l’ensemble. <b>Obligation unique</b> (procès) → <b>hypothèse la plus probable</b>, les autres en annexe.</div>`},
{id:'change',h:'Risque de change : on provisionne la perte, jamais le gain',b:`
<p>Créance ou dette en devises : enregistrée au cours du jour, <b>réévaluée au cours de clôture</b>. L’écart va dans des comptes <b>transitoires</b> : <b class="k">476 (perte latente)</b>, <b class="k">477 (gain latent)</b>. Prudence : gain latent <b>jamais</b> en produit ; perte latente → <b>provision pour perte de change</b> (6865 / 1515).</p>
${T(['','Cours monte','Cours baisse'],[['Créance en devises','Gain (477)','<b>Perte (476)</b>'],['Dette en devises','<b>Perte (476)</b>','Gain (477)']])}
<p><b>Exemple</b> : dette 200 000 USD à 0,7240 (144 800 €) ; clôture 0,73 → 146 000 : perte latente 1 200.</p>
${J({d:'31/12',L:[['476',1200,0],['401',0,1200]]},{L:[['6865',1200,0],['1515',0,1200]]})}
<p>Créance 150 000 GBP à 1,1620 ; clôture 1,15 → perte 1 800 : <b>476 / 411</b> puis 6865 / 1515. Clôture 1,17 → gain 1 200 : 411 / 477, rien d’autre.</p>
<p>À l’ouverture : <b>contrepassation</b> des 476 / 477 ; la provision est reprise (1515 / 7865) au dénouement, la perte réelle allant en 666.</p>
<div class="note"><b>Ajustements</b> obligatoires : couverture de change, emprunt en devises affecté à une immobilisation dans la même devise. Sur option : <b>position globale de change</b> (même devise, échéances proches) → on ne provisionne que la perte nette.</div>`},
{id:'pieges',h:'Les pièges qui coûtent des points',b:`<ol>
<li>Mettre les provisions pour risques (15x) dans les capitaux propres.</li>
<li>Libérer partiellement un apport en nature.</li>
<li>Libérer moins de 1/2 (SA) ou 1/5 (SARL) à la constitution ; moins de 1/4 du nominal + toute la prime en augmentation.</li>
<li>Mettre la prime dans le capital (elle va en 1041).</li>
<li>Augmenter le capital en numéraire alors que l’ancien n’est pas entièrement libéré.</li>
<li>Croire que l’incorporation de réserves touche le résultat ou la trésorerie.</li>
<li>Réserve légale calculée sans retirer le RAN débiteur, ou sans plafond de 10 % du capital.</li>
<li>Premier dividende sur le capital souscrit au lieu du capital libéré, ou sans prorata.</li>
<li>Oublier de solder 131 / 139, ou de virer le reliquat en 777 à la cession.</li>
<li>Inverser 476 / 477, ou comptabiliser un gain latent en produit.</li></ol>`}
],

cards:[
{t:'Définition',q:'Que représentent les capitaux propres ?',a:'Ce que la société doit à ses associés : capital, primes, réserves, report à nouveau, résultat, subventions d’investissement, provisions réglementées.'},
{t:'Principe',q:'Capital minimum légal',a:'SA et SCA : 37 000 €. SARL, EURL, SAS, SNC, SCS : pas de minimum.'},
{t:'Définition',q:'Les trois types d’apports',a:'Numéraire (argent), nature (biens : fonds, véhicule, brevet), industrie (travail, savoir-faire : parts sans capital social).'},
{t:'Définition',q:'Apport pur et simple vs apport à titre onéreux',a:'Pur et simple : rémunéré uniquement en titres. À titre onéreux : la société reprend aussi des dettes ; titres pour l’apport net.'},
{t:'Principe',q:'Libération à la constitution',a:'Apport en nature : intégralement. Numéraire : au moins 1/2 (SA) ou 1/5 (SARL) du nominal, le solde dans les 5 ans.'},
{t:'Définition',q:'Souscrire, appeler, libérer',a:'Souscrire : s’engager à apporter. Appeler : la société réclame les fonds. Libérer : les fonds sont effectivement versés.'},
{t:'Compte',q:'1011, 1012, 1013',a:'Capital souscrit non appelé ; appelé non versé ; appelé versé. Leur total égale toujours le capital social.'},
{t:'Compte',q:'Compte 109 : nature et place au bilan',a:'Actionnaires : capital souscrit non appelé. Créance « dormante » sur les associés, tout en haut de l’actif.'},
{t:'Compte',q:'4561, 4562, 4563',a:'4561 comptes d’apport (promesse) ; 4562 capital appelé non versé (créance exigible) ; 4563 versements reçus sur augmentation de capital (dette provisoire).'},
{t:'Principe',q:'Condition préalable à une augmentation de capital en numéraire',a:'Le capital ancien doit être intégralement libéré.'},
{t:'Calcul',q:'Prime d’émission',a:'Prix d’émission − valeur nominale. Elle compense le droit des anciens actionnaires sur les réserves accumulées.'},
{t:'Principe',q:'Libération minimale en augmentation de capital (SA)',a:'1/4 du nominal + la totalité de la prime ; apports en nature intégralement.'},
{t:'Principe',q:'Incorporation de réserves : effets',a:'Reclassement interne des capitaux propres : capital ↑, réserves ↓. Aucun effet sur le résultat, la trésorerie ni le total des capitaux propres. Actions gratuites ou hausse du nominal.'},
{t:'Principe',q:'Mécanisme de l’IS',a:'4 acomptes (444 débité) ; à la clôture IS dû 695 / 444 ; solde créditeur à payer au plus tard le 15 du 4e mois, débiteur = créance.'},
{t:'Principe',q:'Ordre d’affectation du bénéfice',a:'RAN débiteur, réserve légale, réserves statutaires, premier dividende, réserves facultatives, superdividende, report à nouveau créditeur.'},
{t:'Article',q:'Réserve légale (art. L232-10)',a:'Dotation d’au moins 5 % du bénéfice diminué des pertes antérieures, tant que la réserve légale est inférieure à 10 % du capital social (plafond).'},
{t:'Article',q:'Bénéfice distribuable (art. L232-11)',a:'Bénéfice − pertes antérieures − dotations aux réserves obligatoires (légale, statutaires) + report à nouveau bénéficiaire.'},
{t:'Article',q:'Premier dividende (art. L232-16)',a:'Intérêt statutaire calculé sur le capital libéré et non remboursé, au prorata temporis pour les libérations en cours d’année.'},
{t:'Compte',q:'Compte 457',a:'Associés – dividendes à payer : dette entre l’AG et la mise en paiement (457 / 512).'},
{t:'Principe',q:'Subvention d’investissement : rythme de reprise',a:'Bien amortissable : même durée et rythme que l’amortissement. Non amortissable : durée d’inaliénabilité, à défaut 1/10 par an (art. 312-1).'},
{t:'Compte',q:'131 / 139 / 777',a:'131 subvention d’équipement (montant initial) ; 139 cumul des reprises (débiteur) ; 777 quote-part virée au résultat.'},
{t:'Définition',q:'Dette, provision, passif éventuel',a:'Dette : échéance et montant précis. Provision : échéance ou montant incertain, sortie probable. Passif éventuel : obligation potentielle ou sortie non probable → annexe.'},
{t:'Principe',q:'Évaluation d’une provision (323-2)',a:'Meilleure estimation. Grand nombre d’obligations similaires : sur l’ensemble. Obligation unique : hypothèse la plus probable.'},
{t:'Compte',q:'Constitution et reprise d’une provision',a:'Dotation 68_5 / 15_ (6815, 6865, 6875) ; reprise 15_ / 78_5 (7815, 7865, 7875).'},
{t:'Compte',q:'476 / 477',a:'476 Différence de conversion actif = perte latente ; 477 Différence de conversion passif = gain latent.'},
{t:'Principe',q:'Traitement d’une perte et d’un gain latents de change',a:'Perte latente : 476 + provision 6865 / 1515. Gain latent : 477, jamais en produit (prudence). Contrepassation des écarts à l’ouverture.'},
{t:'Principe',q:'Position globale de change',a:'Option : pour des créances et dettes dans la même devise à échéances proches, on ne provisionne que la perte nette.'}
],

qcm:[
{q:'Capital minimum d’une SA :',o:['1 €','7 500 €','37 000 €','Aucun minimum'],a:2,e:'37 000 € pour les SA et SCA.'},
{q:'À la constitution d’une SA, les actions de numéraire doivent être libérées au minimum :',o:['Du quart','De la moitié','Du cinquième','Intégralement'],a:1,e:'1/2 en SA ; 1/5 en SARL ; solde dans les 5 ans.'},
{q:'Un apport en nature est libéré :',o:['De moitié','Intégralement dès la souscription','Dans les 5 ans','Au choix de l’apporteur'],a:1,e:'On ne peut pas apporter une fraction de bien.'},
{q:'Le compte 109 figure :',o:['Au passif, dans le capital','En tête de l’actif','En dettes','En annexe'],a:1,e:'Capital souscrit non appelé : créance « dormante » sur les associés.'},
{q:'Le compte 4563 représente :',o:['Une créance sur les associés','Une dette provisoire envers les souscripteurs','Du capital définitif','Une réserve'],a:1,e:'Tant que l’augmentation n’est pas définitive, les fonds seraient à rembourser en cas d’échec.'},
{q:'Une augmentation de capital en numéraire suppose que :',o:['Les réserves soient incorporées','Le capital ancien soit intégralement libéré','La société ait 2 ans d’existence','Le résultat soit bénéficiaire'],a:1,e:'Condition préalable.'},
{q:'La prime d’émission est égale à :',o:['Prix d’émission − valeur nominale','Valeur nominale − prix d’émission','Prix d’émission − valeur réelle','Nominal × 1/4'],a:0,e:'Elle va en 1041, pas dans le capital.'},
{q:'En augmentation de capital (SA), la libération minimale est :',o:['1/2 du nominal et la moitié de la prime','1/4 du nominal et la totalité de la prime','1/4 du nominal et 1/4 de la prime','La totalité'],a:1,e:'La prime est toujours versée en entier.'},
{q:'3 000 actions, nominal 10 €, prix 16 €, libération minimale. Fonds minimum à encaisser :',o:['7 500','25 500','30 000','48 000'],a:1,e:'Nominal libéré 30 000 × 1/4 = 7 500 + prime 3 000 × 6 = 18 000.'},
{q:'Une augmentation de capital par incorporation de réserves :',o:['Augmente la trésorerie','Augmente le résultat','Ne modifie ni la trésorerie ni le résultat','Diminue les capitaux propres'],a:2,e:'Simple reclassement interne.'},
{q:'Fonds de commerce apporté 90 000, emprunt repris 20 000. L’apporteur reçoit des titres pour :',o:['90 000','70 000','110 000','20 000'],a:1,e:'Apport à titre onéreux : apport net.'},
{q:'Capital 200 000 ; RL 18 000 ; bénéfice 50 000 ; pas de pertes. Dotation à la réserve légale :',o:['2 500','2 000','5 000','0'],a:1,e:'5 % = 2 500 mais plafond : 20 000 − 18 000 = 2 000.'},
{q:'La dotation à la réserve légale se calcule sur :',o:['Le bénéfice brut','Le bénéfice diminué des pertes antérieures','Le capital','Le bénéfice distribuable'],a:1,e:'Art. L232-10.'},
{q:'Le premier dividende se calcule sur :',o:['Le capital souscrit','Le capital libéré et non remboursé','Les capitaux propres','Le bénéfice'],a:1,e:'Avec prorata temporis pour les libérations en cours d’année.'},
{q:'Dans l’ordre d’affectation, on traite en premier :',o:['La réserve légale','Le report à nouveau débiteur','Le premier dividende','Les réserves facultatives'],a:1,e:'Les pertes antérieures sont épongées en priorité.'},
{q:'Le compte 457 est :',o:['Une charge','Une dette envers les associés','Une réserve','Une créance'],a:1,e:'Dividendes à payer, entre l’AG et le paiement.'},
{q:'Acomptes d’IS versés 48 000 ; IS dû 50 000. Le compte 444 présente :',o:['Un solde débiteur de 2 000','Un solde créditeur de 2 000 (à payer)','Un solde nul','Un solde créditeur de 50 000'],a:1,e:'Reste à payer l’année suivante.'},
{q:'Subvention de 30 000 € pour un bien amorti en linéaire sur 6 ans. Reprise annuelle :',o:['3 000','5 000','6 000','30 000'],a:1,e:'Même rythme que l’amortissement : 30 000 / 6.'},
{q:'Subvention pour un terrain, sans clause d’inaliénabilité. Reprise :',o:['Aucune','1/10 par an','Totale l’année de réception','Sur 5 ans'],a:1,e:'Art. 312-1.'},
{q:'Les provisions pour risques et charges (15x) figurent :',o:['Dans les capitaux propres','Entre les capitaux propres et les dettes','Dans les dettes fournisseurs','À l’actif'],a:1,e:'Seules les provisions réglementées (14x) sont en capitaux propres.'},
{q:'Une provision se distingue d’une dette car :',o:['La sortie de ressources est improbable','Son échéance ou son montant n’est pas fixé précisément','Elle n’est pas envers un tiers','Elle est en annexe'],a:1,e:'Art. 321-5.'},
{q:'Un passif éventuel :',o:['Est provisionné','N’est pas comptabilisé, il est mentionné en annexe','Est une dette','Est en capitaux propres'],a:1,e:'Obligation potentielle ou sortie non probable.'},
{q:'Créance de 10 000 USD enregistrée à 0,92 € ; cours de clôture 0,88 €. On constate :',o:['Un gain latent de 400 (477)','Une perte latente de 400 (476) et une provision','Une perte de change en 666','Rien'],a:1,e:'Créance + cours qui baisse = perte latente.'},
{q:'Un gain latent de change :',o:['Est comptabilisé en 766','Est inscrit en 477 sans produit','Est provisionné','Est ignoré'],a:1,e:'Prudence : jamais de produit latent.'},
{q:'À l’ouverture de N+1, les écarts de conversion :',o:['Sont maintenus','Sont contrepassés','Sont virés en résultat','Sont incorporés au capital'],a:1,e:'On revient à la valeur historique ; la provision, elle, n’est pas contrepassée.'},
{q:'Procès unique : 3 hypothèses de perte (0 à 20 %, 10 000 à 60 %, 25 000 à 20 %). Provision :',o:['7 000 (espérance)','10 000','25 000','0'],a:1,e:'Obligation unique : hypothèse la plus probable ; les autres en annexe.'}
],

ecr:[
{t:'Constitution : promesse d’apport',lvl:1,txt:'La SA Penvern est constituée le 1/03/N : 20 000 actions de 10 €. 5 000 actions rémunèrent l’apport d’un matériel industriel (50 000 €) ; 15 000 actions de numéraire. Passe l’écriture de promesse d’apport (méthode PCG).',L:[['4561',200000,0],['1011',0,200000]],h:['À ce stade, rien n’est appelé.'],x:'La promesse crée une créance globale sur les associés (4561) et du capital non appelé (1011).'},
{t:'Constitution : appel du minimum légal',lvl:2,txt:'Suite : les actions de numéraire sont libérées du minimum légal ; l’apport en nature est libéré. Passe l’écriture d’appel (deux mouvements dans la même écriture).',L:[['109',75000,0],['4562',125000,0],['4561',0,200000],['1011',125000,0],['1012',0,125000]],h:['Numéraire appelé = 150 000 × 1/2 ; nature = 50 000 en totalité.','Appelé 125 000 ; non appelé 75 000. On solde 4561 et on fait passer l’appelé de 1011 à 1012.'],x:'Le 4561 se répartit en 109 (non appelé) et 4562 (appelé). Côté passif, l’appelé passe de 1011 à 1012.'},
{t:'Constitution : réalisation des apports',lvl:2,txt:'Suite : le matériel est apporté et les fonds appelés sont versés en banque.',L:[['2154',50000,0],['512',75000,0],['4562',0,125000],['1012',125000,0],['1013',0,125000]],alt:{'2154':['215','21']},h:['Les biens et l’argent soldent la créance 4562.','Le capital appelé devient versé.'],x:'2154 50 000 + 512 75 000 / 4562 125 000 ; 1012 / 1013 125 000.'},
{t:'Appel et versement du solde',lvl:2,txt:'Le 1/03/N+2, la SA Penvern appelle le solde (75 000 €), versé le jour même. Passe l’appel puis le versement (quatre mouvements).',L:[['4562',75000,0],['109',0,75000],['1011',75000,0],['1012',0,75000],['512',75000,0],['4562',0,75000],['1012',75000,0],['1013',0,75000]],h:['Appel : 109 devient exigible ; 1011 passe en 1012.','Versement : banque / 4562 ; 1012 passe en 1013.'],x:'Après ces écritures, 109, 1011 et 1012 sont soldés : tout le capital est en 1013.'},
{t:'Augmentation : réception des fonds',lvl:2,txt:'La SA émet 4 000 actions nouvelles de nominal 10 € au prix de 18 €, libération minimale. Les fonds sont déposés en banque (certificat du dépositaire).',L:[['512',42000,0],['4563',0,42000]],h:['Libération minimale : 1/4 du nominal + toute la prime.','Nominal libéré 10 000 ; prime 32 000.'],x:'Tant que l’augmentation n’est pas définitive, les fonds sont une dette envers les souscripteurs (4563).'},
{t:'Augmentation définitive',lvl:3,txt:'Suite : l’augmentation de capital devient définitive.',L:[['4563',42000,0],['109',30000,0],['1011',0,30000],['1013',0,10000],['1041',0,32000]],h:['Le capital augmente du nominal total (40 000) : quelle part est versée ?','Non libéré 30 000 → 109 / 1011 ; libéré 10 000 → 1013 ; prime 32 000 → 1041.'],x:'Capital +40 000 (30 000 non appelé + 10 000 versé) ; prime 32 000 en 1041.'},
{t:'Incorporation de réserves',lvl:1,txt:'L’AGE décide d’incorporer au capital 20 000 € de primes d’émission et 30 000 € d’autres réserves.',L:[['1041',20000,0],['1068',30000,0],['1013',0,50000]],h:['Rien à appeler : la richesse est déjà dans la société.'],x:'On crédite directement 1013. Aucun flux, aucun effet sur le résultat.'},
{t:'Affectation du résultat',lvl:3,txt:'Capital 100 000 € (10 000 actions libérées). RL 8 000 ; RAN débiteur 3 000 ; bénéfice 50 000. Statuts : intérêt statutaire 5 % du capital libéré. AG : 15 000 en réserve facultative, dividende global arrondi à 2,50 € par action, reliquat en report à nouveau.',L:[['120',50000,0],['119',0,3000],['1061',0,2000],['1068',0,15000],['457',0,25000],['110',0,5000]],h:['Ordre : RAN débiteur, réserve légale (plafond !), premier dividende, réserves, superdividende, RAN.','RL : 5 % × 47 000 = 2 350, plafond 10 000 − 8 000.','Dividendes = 2,50 × 10 000 ; reste 5 000.'],x:'RL plafonnée à 2 000 ; dividendes 25 000 (5 000 + 20 000) en 457 ; reliquat 5 000 en 110.'},
{t:'Impôt sur les sociétés',lvl:1,txt:'Résultat fiscal de N : 120 000 € ; taux donné par l’énoncé : 25 %. Constate l’IS dû au 31/12.',L:[['695',30000,0],['444',0,30000]],h:['Charge d’impôt / État.'],x:'695 / 444 pour 30 000. Les acomptes déjà versés sont au débit du 444.'},
{t:'Reprise de subvention',lvl:2,txt:'Le 1/07/N, subvention d’équipement de 24 000 € reçue pour un matériel de 60 000 € amorti en linéaire sur 4 ans (mise en service le 1/07/N). Reprise au 31/12/N.',L:[['139',3000,0],['777',0,3000]],h:['Même rythme que l’amortissement, prorata compris.','24 000 / 4 × 6/12.'],x:'139 / 777 pour 3 000.'},
{t:'Provision pour litige',lvl:1,txt:'Un ancien salarié réclame 40 000 € aux prud’hommes ; l’avocat estime la condamnation probable à 15 000 €.',L:[['6815',15000,0],['1511',0,15000]],alt:{'6815':['6875']},h:['Hypothèse la plus probable.'],x:'Provision pour litige 15 000 (6815 / 1511 ; 6875 si l’énoncé la qualifie d’exceptionnelle).'},
{t:'Dette en devises à la clôture',lvl:2,txt:'Dette fournisseur de 50 000 USD enregistrée au cours de 0,90 € ; cours de clôture : 0,94 €. Passe l’écart de conversion puis la provision.',L:[['476',2000,0],['401',0,2000],['6865',2000,0],['1515',0,2000]],h:['Dette + cours qui monte : gain ou perte ?','47 000 − 45 000 = 2 000 de perte latente.'],x:'476 / 401 (la dette est réévaluée) puis provision 6865 / 1515.'},
{t:'Créance en devises à la clôture',lvl:1,txt:'Créance client de 20 000 GBP enregistrée à 1,15 € ; cours de clôture : 1,18 €.',L:[['411',600,0],['477',0,600]],h:['Créance + cours qui monte.'],x:'Gain latent 600 : 411 / 477, sans produit (prudence).'}
],

ex:[
{t:'Questions de cours rédigées',lvl:1,txt:'<p>Réponds en quelques lignes.</p>',qs:[
{q:'Pourquoi le compte 109 figure-t-il à l’actif alors qu’il concerne le capital ?',h:['Que représente-t-il pour la société ?'],s:'<p>Il représente une <b>créance</b> de la société sur ses associés : le capital qu’ils ont promis mais qu’elle n’a pas encore appelé. Le capital social figure en entier au passif (1011) ; la promesse non appelée est sa contrepartie à l’actif, présentée en tête car elle n’est pas encore exigible.</p>'},
{q:'Pourquoi émettre des actions avec une prime ?',h:['Pense aux anciens actionnaires et aux réserves.'],s:'<p>La société a accumulé des réserves : chaque action vaut plus que son nominal. Émettre au nominal ferait profiter gratuitement les nouveaux actionnaires de richesses créées par les anciens. La prime (prix − nominal) compense ce droit d’entrée ; elle va en 1041, le capital restant au nominal.</p>'},
{q:'Pourquoi étaler une subvention d’investissement plutôt que de la prendre en produit immédiatement ?',h:['Rattachement des charges et des produits.'],s:'<p>Le bien subventionné génère une charge d’amortissement chaque année. En reprenant la subvention au même rythme, le produit (777) compense la charge sur toute la durée d’utilisation : le résultat n’est pas gonflé l’année de réception. Pour un terrain sans clause d’inaliénabilité : 1/10 par an.</p>'}]},
{t:'Constitution de la SA Ty Glaz',lvl:3,txt:'<p>SA constituée le 1/02/N, capital 300 000 € (30 000 actions de 10 €). M. Le Goff apporte un fonds de commerce évalué 90 000 € ; la société reprend l’emprunt de 20 000 € qui y est lié. Les autres actions sont de numéraire, libérées du minimum légal. Méthode PCG.</p>',qs:[
{q:'Combien d’actions reçoit M. Le Goff ? Calcule l’appelé et le non appelé.',h:['Apport à titre onéreux.'],s:'<p>Apport net 70 000 → <b>7 000 actions</b>. Numéraire : 23 000 actions = 230 000, appelé 1/2 = 115 000. Appelé total = 70 000 + 115 000 = <b>185 000</b> ; non appelé <b>115 000</b>.</p>'},
{q:'Passe les écritures de promesse, d’appel et de réalisation.',h:['À la réalisation, l’emprunt repris est crédité.'],s:`${J({d:'Promesse',L:[['4561',300000,0],['1011',0,300000]]},{d:'Appel',L:[['109',115000,0],['4562',185000,0],['4561',0,300000]]},{L:[['1011',185000,0],['1012',0,185000]]},{d:'Réalisation',L:[['207',90000,0],['512',115000,0],['164',0,20000],['4562',0,185000]]},{L:[['1012',185000,0],['1013',0,185000]]})}`},
{q:'Présente le bilan après réalisation.',h:['L’actif commence par 109.'],s:`${T(['Actif','Montant','Passif','Montant'],[['Capital souscrit non appelé',115000,'Capital (dont versé 185 000)',300000],['Fonds commercial',90000,'Emprunt',20000],['Banque',115000,'',''],['Total',320000,'Total',320000]])}`},
{q:'Le 1/09/N+1, appel et versement du solde : écritures.',h:['Quatre mouvements.'],s:`${J({d:'Appel',L:[['4562',115000,0],['109',0,115000]]},{L:[['1011',115000,0],['1012',0,115000]]},{d:'Versement',L:[['512',115000,0],['4562',0,115000]]},{L:[['1012',115000,0],['1013',0,115000]]})}`}]},
{t:'Affectation avec augmentation de capital en cours d’année',lvl:3,txt:'<p>Au 1/01/N : capital 400 000 € (40 000 actions de 10 €), entièrement libéré. Le 1/07/N : émission de 10 000 actions de nominal 10 €, libérées du quart. Au 31/12/N : réserve légale 38 000 € ; report à nouveau débiteur 4 000 € ; bénéfice 120 000 €. Statuts : intérêt statutaire de 6 % du capital libéré, prorata temporis. L’AG de N+1 décide : 30 000 € en réserve facultative ; superdividende identique pour toutes les actions, arrondi au dixième d’euro inférieur ; reliquat en report à nouveau.</p>',qs:[
{q:'Calcule la dotation à la réserve légale et le bénéfice distribuable.',h:['Plafond : 10 % du capital social (nominal total à la clôture).'],s:'<p>Base : 120 000 − 4 000 = 116 000 ; 5 % = <b>5 800</b>. Plafond : 10 % × 500 000 − 38 000 = 12 000 → non atteint. Bénéfice distribuable = 120 000 − 4 000 − 5 800 = <b>110 200</b>.</p>'},
{q:'Calcule le premier dividende.',h:['Anciennes actions sur 12 mois ; nouvelles sur le capital libéré, 6 mois.'],s:'<p>Anciennes : 400 000 × 6 % = 24 000. Nouvelles : 100 000 × 1/4 = 25 000 libérés × 6 % × 6/12 = 750. Total <b>24 750</b> (0,60 € par ancienne action, 0,075 € par nouvelle).</p>'},
{q:'Calcule le superdividende, le report à nouveau et passe l’écriture d’affectation.',h:['Reste après premier dividende et réserve facultative, à diviser par 50 000 actions.'],s:`<p>110 200 − 24 750 − 30 000 = 55 450 ; 55 450 / 50 000 = 1,109 → <b>1,10 €</b> → 55 000 ; RAN créditeur <b>450</b>. Dividendes totaux : 24 750 + 55 000 = 79 750.</p>${J({d:'AG N+1',L:[['120',120000,0],['119',0,4000],['1061',0,5800],['1068',0,30000],['457',0,79750],['110',0,450]]})}`}]},
{t:'Subvention et cession anticipée',lvl:2,txt:'<p>Matériel de 80 000 € acquis et mis en service le 1/04/N, amorti en linéaire sur 5 ans. Subvention d’équipement de 32 000 € reçue le 1/04/N. Le matériel est cédé le 31/12/N+2.</p>',qs:[
{q:'Écritures de réception et de reprise en N et N+1.',h:['40 % du bien est subventionné : la reprise suit l’amortissement.'],s:`${J({d:'1/04/N',L:[['512',32000,0],['131',0,32000]]},{d:'31/12/N',L:[['139',4800,0],['777',0,4800]],lib:'32 000 / 5 × 9/12'},{d:'31/12/N+1',L:[['139',6400,0],['777',0,6400]]})}`},
{q:'Écritures relatives à la subvention lors de la cession.',h:['Reprise normale N+2, puis le reliquat d’un coup.'],s:`${J({d:'31/12/N+2',L:[['139',6400,0],['777',0,6400]],lib:'Reprise normale'},{d:'31/12/N+2',L:[['139',14400,0],['777',0,14400]],lib:'Reliquat : 32 000 − 17 600'},{L:[['131',32000,0],['139',0,32000]],lib:'Solde des comptes'})}`}]},
{t:'Provisions et change chez Morlaix Export',lvl:3,txt:`<p>Clôture du 31/12/N :</p><ol type="a">
<li>Un client réclame 25 000 € de dommages. Selon l’avocat : aucune condamnation (20 %), 10 000 € (60 %), 25 000 € (20 %).</li>
<li>20 000 produits vendus sous garantie d’un an ; taux de retour attendu 2 % ; coût moyen d’une réparation 50 €.</li>
<li>La société s’est portée caution pour une filiale en bonne santé financière.</li>
<li>Dette fournisseur de 80 000 USD (enregistrée à 0,92 €) et créance client de 60 000 USD (enregistrée à 0,90 €), échéances en février N+1. Cours de clôture : 0,95 €.</li></ol>`,qs:[
{q:'Traite a, b et c.',h:['Obligation unique ou grand nombre ? Sortie probable ?'],s:`<p>a) Obligation unique : hypothèse la plus probable → provision <b>10 000</b> ; les autres hypothèses en annexe. b) Grand nombre : 20 000 × 2 % × 50 = <b>20 000</b>. c) Sortie non probable → <b>passif éventuel</b>, annexe seulement.</p>${J({L:[['6815',30000,0],['1511',0,10000],['1512',0,20000]],lib:'Litige et garanties'})}`},
{q:'Calcule les écarts de conversion et passe les écritures, avec et sans position globale de change.',h:['Dette : cours ↑ → perte. Créance : cours ↑ → gain.','Même devise, échéances proches : position globale possible.'],s:`<p>Dette : 80 000 × (0,95 − 0,92) = <b>2 400 de perte latente</b>. Créance : 60 000 × (0,95 − 0,90) = <b>3 000 de gain latent</b>.</p>${J({L:[['476',2400,0],['401',0,2400]]},{L:[['411',3000,0],['477',0,3000]]})}<p><b>Sans</b> position globale : provision 6865 / 1515 pour <b>2 400</b>. <b>Avec</b> (même devise, échéances voisines) : perte nette = 2 400 − 3 000 &lt; 0 → <b>aucune provision</b>.</p>`},
{q:'Écritures au 01/01/N+1 pour le change.',h:['Retour à la valeur historique.'],s:`${J({d:'01/01/N+1',L:[['401',2400,0],['476',0,2400]]},{L:[['477',3000,0],['411',0,3000]]})}<p>La provision éventuelle n’est pas contrepassée : elle est reprise au dénouement.</p>`}]}
]
});
