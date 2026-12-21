# Nouveaux textes de la version 1.2 pour les 7 langues déjà présentes
# Injectés dans src/lang/<langue>.js juste avant help_html
import json, re, sys

K = {
 'fr': {
  'rt_motor3': "Moteur triphasé", 'rt_motor1': "Moteur monophasé", 'rt_heat3': "Chauffage / four triphasé", 'rt_heat1': "Chauffage / four monophasé", 'rt_light': "Éclairage", 'rt_socket': "Prises de courant", 'rt_other': "Autre récepteur",
  'study_kind': "Type d'étude", 'kind_install': "Installation complète", 'kind_single': "Un seul récepteur",
  'kind_install_tip': "Schéma unifilaire, alimentation générale (bilan de Boucherot) et plusieurs récepteurs en dérivation",
  'kind_single_tip': "Étude d'un seul circuit, sans alimentation générale au-dessus",
  'view_schema': "Schéma unifilaire", 'schema_sub': "Point de départ de l'étude", 'add_receiver': "+ Ajouter un récepteur",
  'schema_hint': "Ajoutez les récepteurs en dérivation avec le bouton +, puis cliquez sur un départ (ou sur Q0 / W0) pour ouvrir son étude.",
  'schema_hint_single': "Étude d'un seul récepteur : cliquez sur le départ pour ouvrir son étude.",
  'k2_extra': "Cas particuliers du facteur K2 (à cocher)", 'col_coef': "Coefficient",
  'k2_multi': "Câbles posés en plusieurs couches", 'k2_l2': "2 couches", 'k2_l3': "3 couches", 'k2_l45': "4 ou 5 couches",
  'k2_over9': "Plus de 9 circuits ou câbles multiconducteurs jointifs",
  'k2_over9_note': "Au-delà de 9 : pas de réduction supplémentaire (on garde la valeur de la colonne 9), sauf pour les câbles encastrés ou noyés (colonnes 12, 16, 20).",
  'layers_word': "couches", 'k2_col_more': "colonne 12, 16 ou 20 du tableau", 'k2_col9': "on garde la valeur de la colonne 9",
  'del_receiver': "Supprimer ce récepteur", 'pick_title': "Ajouter un récepteur en dérivation",
  'pick_intro': "Choisissez le type de récepteur : il est ajouté sur le jeu de barres avec des valeurs courantes, que vous modifierez dans son étude.",
  'rec_added': "Récepteur ajouté", 'set_wire': "Couleur des traits du schéma", 'new_title': "Nouveau projet",
  'confirm_single': "Une étude d'un seul récepteur ne garde que le circuit sélectionné (ou le premier). Continuer ?",
  'help_new': "<h3>Démarrer une étude</h3><p>« Nouveau » propose deux types d'étude. <b>Installation complète</b> : on part du <b>schéma unifilaire</b> ; le bouton <b>+</b> ajoute un récepteur en dérivation sur le jeu de barres (moteur, chauffage, éclairage, prises…), sans rien dessiner. Un clic sur un départ ouvre son étude, un clic sur Q0 / W0 ouvre l'alimentation générale. <b>Un seul récepteur</b> : étude d'un circuit seul, sans alimentation générale. Le type d'étude se change aussi dans la barre de gauche.</p><h3>Cas particuliers de K2</h3><p>Sous le tableau K2, cochez « plusieurs couches » (× 0,80, 0,73 ou 0,70) ou « plus de 9 câbles » : le calcul en tient compte automatiquement et la formule détaille K2.</p><h3>Réglages</h3><p>Comme dans LUX DUO : langue (12 langues), thème, taille du texte, coins, couleurs des boutons et du schéma, fond, panneaux, bandeau, papier et boutons en relief.</p>"
 },
 'en': {
  'rt_motor3': "Three-phase motor", 'rt_motor1': "Single-phase motor", 'rt_heat3': "Three-phase heater / oven", 'rt_heat1': "Single-phase heater / oven", 'rt_light': "Lighting", 'rt_socket': "Socket outlets", 'rt_other': "Other load",
  'study_kind': "Type of study", 'kind_install': "Complete installation", 'kind_single': "Single load",
  'kind_install_tip': "Single-line diagram, main supply (Boucherot balance) and several loads connected in parallel",
  'kind_single_tip': "Study of one circuit only, without a main supply upstream",
  'view_schema': "Single-line diagram", 'schema_sub': "Starting point of the study", 'add_receiver': "+ Add a load",
  'schema_hint': "Add loads in parallel with the + button, then click a feeder (or Q0 / W0) to open its study.",
  'schema_hint_single': "Single-load study: click the feeder to open its study.",
  'k2_extra': "Special cases of factor K2 (tick if applicable)", 'col_coef': "Factor",
  'k2_multi': "Cables laid in several layers", 'k2_l2': "2 layers", 'k2_l3': "3 layers", 'k2_l45': "4 or 5 layers",
  'k2_over9': "More than 9 touching circuits or multicore cables",
  'k2_over9_note': "Beyond 9: no further reduction (the value of column 9 is kept), except for embedded or enclosed cables (columns 12, 16, 20).",
  'layers_word': "layers", 'k2_col_more': "column 12, 16 or 20 of the table", 'k2_col9': "the value of column 9 is kept",
  'del_receiver': "Delete this load", 'pick_title': "Add a load in parallel",
  'pick_intro': "Choose the type of load: it is added to the busbar with typical values, which you can change in its study.",
  'rec_added': "Load added", 'set_wire': "Diagram line colour", 'new_title': "New project",
  'confirm_single': "A single-load study only keeps the selected circuit (or the first one). Continue?",
  'help_new': "<h3>Starting a study</h3><p>“New” offers two types of study. <b>Complete installation</b>: you start from the <b>single-line diagram</b>; the <b>+</b> button adds a load in parallel on the busbar (motor, heater, lighting, sockets…) with nothing to draw. Click a feeder to open its study, click Q0 / W0 to open the main supply. <b>Single load</b>: study of one circuit only, without a main supply. The type of study can also be changed in the left bar.</p><h3>Special cases of K2</h3><p>Under the K2 table, tick “several layers” (× 0.80, 0.73 or 0.70) or “more than 9 cables”: the calculation takes it into account automatically and the formula details K2.</p><h3>Settings</h3><p>As in LUX DUO: language (12 languages), theme, text size, corners, button and diagram colours, background, panels, top bar, paper and raised buttons.</p>"
 },
 'es': {
  'rt_motor3': "Motor trifásico", 'rt_motor1': "Motor monofásico", 'rt_heat3': "Calefacción / horno trifásico", 'rt_heat1': "Calefacción / horno monofásico", 'rt_light': "Alumbrado", 'rt_socket': "Tomas de corriente", 'rt_other': "Otro receptor",
  'study_kind': "Tipo de estudio", 'kind_install': "Instalación completa", 'kind_single': "Un solo receptor",
  'kind_install_tip': "Esquema unifilar, alimentación general (balance de Boucherot) y varios receptores en derivación",
  'kind_single_tip': "Estudio de un solo circuito, sin alimentación general aguas arriba",
  'view_schema': "Esquema unifilar", 'schema_sub': "Punto de partida del estudio", 'add_receiver': "+ Añadir un receptor",
  'schema_hint': "Añada los receptores en derivación con el botón + y luego haga clic en una salida (o en Q0 / W0) para abrir su estudio.",
  'schema_hint_single': "Estudio de un solo receptor: haga clic en la salida para abrir su estudio.",
  'k2_extra': "Casos particulares del factor K2 (marcar)", 'col_coef': "Coeficiente",
  'k2_multi': "Cables instalados en varias capas", 'k2_l2': "2 capas", 'k2_l3': "3 capas", 'k2_l45': "4 o 5 capas",
  'k2_over9': "Más de 9 circuitos o cables multiconductores en contacto",
  'k2_over9_note': "Más de 9: sin reducción adicional (se mantiene el valor de la columna 9), salvo para cables empotrados o embutidos (columnas 12, 16, 20).",
  'layers_word': "capas", 'k2_col_more': "columna 12, 16 o 20 de la tabla", 'k2_col9': "se mantiene el valor de la columna 9",
  'del_receiver': "Eliminar este receptor", 'pick_title': "Añadir un receptor en derivación",
  'pick_intro': "Elija el tipo de receptor: se añade al embarrado con valores habituales, que podrá modificar en su estudio.",
  'rec_added': "Receptor añadido", 'set_wire': "Color de las líneas del esquema", 'new_title': "Nuevo proyecto",
  'confirm_single': "Un estudio de un solo receptor solo conserva el circuito seleccionado (o el primero). ¿Continuar?",
  'help_new': "<h3>Empezar un estudio</h3><p>«Nuevo» propone dos tipos de estudio. <b>Instalación completa</b>: se parte del <b>esquema unifilar</b>; el botón <b>+</b> añade un receptor en derivación en el embarrado (motor, calefacción, alumbrado, tomas…) sin dibujar nada. Un clic en una salida abre su estudio y un clic en Q0 / W0 abre la alimentación general. <b>Un solo receptor</b>: estudio de un circuito aislado, sin alimentación general. El tipo de estudio también se cambia en la barra izquierda.</p><h3>Casos particulares de K2</h3><p>Bajo la tabla K2, marque «varias capas» (× 0,80, 0,73 o 0,70) o «más de 9 cables»: el cálculo lo tiene en cuenta automáticamente y la fórmula detalla K2.</p><h3>Ajustes</h3><p>Como en LUX DUO: idioma (12 idiomas), tema, tamaño del texto, esquinas, colores de los botones y del esquema, fondo, paneles, banda superior, papel y botones en relieve.</p>"
 },
 'pt': {
  'rt_motor3': "Motor trifásico", 'rt_motor1': "Motor monofásico", 'rt_heat3': "Aquecimento / forno trifásico", 'rt_heat1': "Aquecimento / forno monofásico", 'rt_light': "Iluminação", 'rt_socket': "Tomadas", 'rt_other': "Outro recetor",
  'study_kind': "Tipo de estudo", 'kind_install': "Instalação completa", 'kind_single': "Um só recetor",
  'kind_install_tip': "Esquema unifilar, alimentação geral (balanço de Boucherot) e vários recetores em derivação",
  'kind_single_tip': "Estudo de um só circuito, sem alimentação geral a montante",
  'view_schema': "Esquema unifilar", 'schema_sub': "Ponto de partida do estudo", 'add_receiver': "+ Adicionar um recetor",
  'schema_hint': "Adicione os recetores em derivação com o botão + e depois clique numa saída (ou em Q0 / W0) para abrir o seu estudo.",
  'schema_hint_single': "Estudo de um só recetor: clique na saída para abrir o seu estudo.",
  'k2_extra': "Casos particulares do fator K2 (assinalar)", 'col_coef': "Coeficiente",
  'k2_multi': "Cabos instalados em várias camadas", 'k2_l2': "2 camadas", 'k2_l3': "3 camadas", 'k2_l45': "4 ou 5 camadas",
  'k2_over9': "Mais de 9 circuitos ou cabos multicondutores justapostos",
  'k2_over9_note': "Acima de 9: sem redução adicional (mantém-se o valor da coluna 9), exceto para cabos embebidos ou incorporados (colunas 12, 16, 20).",
  'layers_word': "camadas", 'k2_col_more': "coluna 12, 16 ou 20 da tabela", 'k2_col9': "mantém-se o valor da coluna 9",
  'del_receiver': "Eliminar este recetor", 'pick_title': "Adicionar um recetor em derivação",
  'pick_intro': "Escolha o tipo de recetor: é adicionado ao barramento com valores habituais, que poderá alterar no seu estudo.",
  'rec_added': "Recetor adicionado", 'set_wire': "Cor das linhas do esquema", 'new_title': "Novo projeto",
  'confirm_single': "Um estudo de um só recetor mantém apenas o circuito selecionado (ou o primeiro). Continuar?",
  'help_new': "<h3>Começar um estudo</h3><p>«Novo» propõe dois tipos de estudo. <b>Instalação completa</b>: parte-se do <b>esquema unifilar</b>; o botão <b>+</b> adiciona um recetor em derivação no barramento (motor, aquecimento, iluminação, tomadas…) sem desenhar nada. Um clique numa saída abre o seu estudo e um clique em Q0 / W0 abre a alimentação geral. <b>Um só recetor</b>: estudo de um circuito isolado, sem alimentação geral. O tipo de estudo também se muda na barra esquerda.</p><h3>Casos particulares de K2</h3><p>Sob a tabela K2, assinale «várias camadas» (× 0,80, 0,73 ou 0,70) ou «mais de 9 cabos»: o cálculo tem isso em conta automaticamente e a fórmula detalha K2.</p><h3>Definições</h3><p>Como no LUX DUO: idioma (12 idiomas), tema, tamanho do texto, cantos, cores dos botões e do esquema, fundo, painéis, faixa superior, papel e botões em relevo.</p>"
 },
 'it': {
  'rt_motor3': "Motore trifase", 'rt_motor1': "Motore monofase", 'rt_heat3': "Riscaldamento / forno trifase", 'rt_heat1': "Riscaldamento / forno monofase", 'rt_light': "Illuminazione", 'rt_socket': "Prese di corrente", 'rt_other': "Altro utilizzatore",
  'study_kind': "Tipo di studio", 'kind_install': "Impianto completo", 'kind_single': "Un solo utilizzatore",
  'kind_install_tip': "Schema unifilare, alimentazione generale (bilancio di Boucherot) e più utilizzatori in derivazione",
  'kind_single_tip': "Studio di un solo circuito, senza alimentazione generale a monte",
  'view_schema': "Schema unifilare", 'schema_sub': "Punto di partenza dello studio", 'add_receiver': "+ Aggiungi un utilizzatore",
  'schema_hint': "Aggiungete gli utilizzatori in derivazione con il pulsante +, poi cliccate su una partenza (o su Q0 / W0) per aprire il suo studio.",
  'schema_hint_single': "Studio di un solo utilizzatore: cliccate sulla partenza per aprire il suo studio.",
  'k2_extra': "Casi particolari del fattore K2 (da spuntare)", 'col_coef': "Coefficiente",
  'k2_multi': "Cavi posati su più strati", 'k2_l2': "2 strati", 'k2_l3': "3 strati", 'k2_l45': "4 o 5 strati",
  'k2_over9': "Più di 9 circuiti o cavi multipolari a contatto",
  'k2_over9_note': "Oltre 9: nessuna riduzione aggiuntiva (si mantiene il valore della colonna 9), tranne per i cavi incassati o annegati (colonne 12, 16, 20).",
  'layers_word': "strati", 'k2_col_more': "colonna 12, 16 o 20 della tabella", 'k2_col9': "si mantiene il valore della colonna 9",
  'del_receiver': "Elimina questo utilizzatore", 'pick_title': "Aggiungi un utilizzatore in derivazione",
  'pick_intro': "Scegliete il tipo di utilizzatore: viene aggiunto alla sbarra con valori tipici, che potrete modificare nel suo studio.",
  'rec_added': "Utilizzatore aggiunto", 'set_wire': "Colore delle linee dello schema", 'new_title': "Nuovo progetto",
  'confirm_single': "Uno studio di un solo utilizzatore conserva solo il circuito selezionato (o il primo). Continuare?",
  'help_new': "<h3>Iniziare uno studio</h3><p>«Nuovo» propone due tipi di studio. <b>Impianto completo</b>: si parte dallo <b>schema unifilare</b>; il pulsante <b>+</b> aggiunge un utilizzatore in derivazione sulla sbarra (motore, riscaldamento, illuminazione, prese…) senza disegnare nulla. Un clic su una partenza apre il suo studio, un clic su Q0 / W0 apre l'alimentazione generale. <b>Un solo utilizzatore</b>: studio di un circuito isolato, senza alimentazione generale. Il tipo di studio si cambia anche nella barra di sinistra.</p><h3>Casi particolari di K2</h3><p>Sotto la tabella K2, spuntate «più strati» (× 0,80, 0,73 o 0,70) o «più di 9 cavi»: il calcolo ne tiene conto automaticamente e la formula dettaglia K2.</p><h3>Impostazioni</h3><p>Come in LUX DUO: lingua (12 lingue), tema, dimensione del testo, angoli, colori dei pulsanti e dello schema, sfondo, pannelli, barra superiore, carta e pulsanti in rilievo.</p>"
 },
 'de': {
  'rt_motor3': "Drehstrommotor", 'rt_motor1': "Einphasenmotor", 'rt_heat3': "Heizung / Ofen dreiphasig", 'rt_heat1': "Heizung / Ofen einphasig", 'rt_light': "Beleuchtung", 'rt_socket': "Steckdosen", 'rt_other': "Anderer Verbraucher",
  'study_kind': "Art der Untersuchung", 'kind_install': "Vollständige Anlage", 'kind_single': "Ein einzelner Verbraucher",
  'kind_install_tip': "Übersichtsschaltplan, Hauptzuleitung (Bilanz nach Boucherot) und mehrere parallel abgehende Verbraucher",
  'kind_single_tip': "Untersuchung eines einzelnen Stromkreises ohne vorgelagerte Hauptzuleitung",
  'view_schema': "Übersichtsschaltplan", 'schema_sub': "Ausgangspunkt der Untersuchung", 'add_receiver': "+ Verbraucher hinzufügen",
  'schema_hint': "Fügen Sie mit der Schaltfläche + Verbraucher als Abgänge hinzu und klicken Sie dann auf einen Abgang (oder auf Q0 / W0), um seine Berechnung zu öffnen.",
  'schema_hint_single': "Einzelner Verbraucher: klicken Sie auf den Abgang, um seine Berechnung zu öffnen.",
  'k2_extra': "Sonderfälle des Faktors K2 (zum Ankreuzen)", 'col_coef': "Faktor",
  'k2_multi': "Kabel in mehreren Lagen verlegt", 'k2_l2': "2 Lagen", 'k2_l3': "3 Lagen", 'k2_l45': "4 oder 5 Lagen",
  'k2_over9': "Mehr als 9 berührende Stromkreise oder mehradrige Kabel",
  'k2_over9_note': "Über 9: keine weitere Minderung (der Wert der Spalte 9 bleibt), außer bei eingebetteten oder eingemauerten Kabeln (Spalten 12, 16, 20).",
  'layers_word': "Lagen", 'k2_col_more': "Spalte 12, 16 oder 20 der Tabelle", 'k2_col9': "der Wert der Spalte 9 bleibt",
  'del_receiver': "Diesen Verbraucher löschen", 'pick_title': "Verbraucher als Abgang hinzufügen",
  'pick_intro': "Wählen Sie die Art des Verbrauchers: er wird mit üblichen Werten an der Sammelschiene angeschlossen, die Sie in seiner Berechnung ändern können.",
  'rec_added': "Verbraucher hinzugefügt", 'set_wire': "Linienfarbe des Schaltplans", 'new_title': "Neues Projekt",
  'confirm_single': "Bei einem einzelnen Verbraucher bleibt nur der ausgewählte (oder der erste) Stromkreis erhalten. Fortfahren?",
  'help_new': "<h3>Eine Untersuchung beginnen</h3><p>„Neu“ bietet zwei Arten von Untersuchungen. <b>Vollständige Anlage</b>: man beginnt mit dem <b>Übersichtsschaltplan</b>; die Schaltfläche <b>+</b> fügt einen Verbraucher an der Sammelschiene hinzu (Motor, Heizung, Beleuchtung, Steckdosen…), ohne etwas zu zeichnen. Ein Klick auf einen Abgang öffnet seine Berechnung, ein Klick auf Q0 / W0 die Hauptzuleitung. <b>Ein einzelner Verbraucher</b>: Berechnung eines einzelnen Stromkreises ohne Hauptzuleitung. Die Art der Untersuchung lässt sich auch in der linken Leiste ändern.</p><h3>Sonderfälle von K2</h3><p>Unter der K2-Tabelle „mehrere Lagen“ (× 0,80, 0,73 oder 0,70) oder „mehr als 9 Kabel“ ankreuzen: die Berechnung berücksichtigt dies automatisch und die Formel zeigt K2 im Detail.</p><h3>Einstellungen</h3><p>Wie in LUX DUO: Sprache (12 Sprachen), Design, Textgröße, Ecken, Farben der Schaltflächen und des Schaltplans, Hintergrund, Bereiche, obere Leiste, Papier und erhabene Schaltflächen.</p>"
 },
 'el': {
  'rt_motor3': "Τριφασικός κινητήρας", 'rt_motor1': "Μονοφασικός κινητήρας", 'rt_heat3': "Τριφασική θέρμανση / φούρνος", 'rt_heat1': "Μονοφασική θέρμανση / φούρνος", 'rt_light': "Φωτισμός", 'rt_socket': "Ρευματοδότες", 'rt_other': "Άλλος καταναλωτής",
  'study_kind': "Είδος μελέτης", 'kind_install': "Πλήρης εγκατάσταση", 'kind_single': "Ένας μόνο καταναλωτής",
  'kind_install_tip': "Μονογραμμικό σχέδιο, γενική τροφοδοσία (ισολογισμός Boucherot) και πολλοί καταναλωτές σε παράλληλες αναχωρήσεις",
  'kind_single_tip': "Μελέτη ενός μόνο κυκλώματος, χωρίς γενική τροφοδοσία ανάντη",
  'view_schema': "Μονογραμμικό σχέδιο", 'schema_sub': "Σημείο εκκίνησης της μελέτης", 'add_receiver': "+ Προσθήκη καταναλωτή",
  'schema_hint': "Προσθέστε καταναλωτές με το κουμπί + και μετά κάντε κλικ σε μια αναχώρηση (ή στο Q0 / W0) για να ανοίξει η μελέτη της.",
  'schema_hint_single': "Μελέτη ενός καταναλωτή: κάντε κλικ στην αναχώρηση για να ανοίξει η μελέτη της.",
  'k2_extra': "Ειδικές περιπτώσεις του συντελεστή K2 (προς επιλογή)", 'col_coef': "Συντελεστής",
  'k2_multi': "Καλώδια σε πολλές στρώσεις", 'k2_l2': "2 στρώσεις", 'k2_l3': "3 στρώσεις", 'k2_l45': "4 ή 5 στρώσεις",
  'k2_over9': "Πάνω από 9 εφαπτόμενα κυκλώματα ή πολυπολικά καλώδια",
  'k2_over9_note': "Πάνω από 9: καμία επιπλέον μείωση (κρατάμε την τιμή της στήλης 9), εκτός από χωνευτά ή εντοιχισμένα καλώδια (στήλες 12, 16, 20).",
  'layers_word': "στρώσεις", 'k2_col_more': "στήλη 12, 16 ή 20 του πίνακα", 'k2_col9': "κρατάμε την τιμή της στήλης 9",
  'del_receiver': "Διαγραφή αυτού του καταναλωτή", 'pick_title': "Προσθήκη καταναλωτή σε αναχώρηση",
  'pick_intro': "Επιλέξτε τον τύπο καταναλωτή: προστίθεται στους ζυγούς με συνήθεις τιμές, που μπορείτε να αλλάξετε στη μελέτη του.",
  'rec_added': "Ο καταναλωτής προστέθηκε", 'set_wire': "Χρώμα γραμμών του σχεδίου", 'new_title': "Νέο έργο",
  'confirm_single': "Η μελέτη ενός καταναλωτή κρατά μόνο το επιλεγμένο (ή το πρώτο) κύκλωμα. Συνέχεια;",
  'help_new': "<h3>Έναρξη μελέτης</h3><p>Το «Νέο» προσφέρει δύο είδη μελέτης. <b>Πλήρης εγκατάσταση</b>: ξεκινάμε από το <b>μονογραμμικό σχέδιο</b>· το κουμπί <b>+</b> προσθέτει καταναλωτή στους ζυγούς (κινητήρα, θέρμανση, φωτισμό, ρευματοδότες…) χωρίς σχεδίαση. Κλικ σε μια αναχώρηση ανοίγει τη μελέτη της, κλικ στο Q0 / W0 ανοίγει τη γενική τροφοδοσία. <b>Ένας μόνο καταναλωτής</b>: μελέτη ενός κυκλώματος χωρίς γενική τροφοδοσία. Το είδος μελέτης αλλάζει και από την αριστερή στήλη.</p><h3>Ειδικές περιπτώσεις του K2</h3><p>Κάτω από τον πίνακα K2, επιλέξτε «πολλές στρώσεις» (× 0,80, 0,73 ή 0,70) ή «πάνω από 9 καλώδια»: ο υπολογισμός τα λαμβάνει υπόψη αυτόματα και ο τύπος αναλύει το K2.</p><h3>Ρυθμίσεις</h3><p>Όπως στο LUX DUO: γλώσσα (12 γλώσσες), θέμα, μέγεθος κειμένου, γωνίες, χρώματα κουμπιών και σχεδίου, φόντο, πάνελ, επάνω μπάρα, χαρτί και ανάγλυφα κουμπιά.</p>"
 }
}

for lang, d in K.items():
    p = f'src/lang/{lang}.js'
    s = open(p, encoding='utf-8').read()
    if "rt_motor3:" in s:
        continue
    block = ''.join(f'  {k}: {json.dumps(v, ensure_ascii=False)},\n' for k, v in d.items())
    i = s.index('  help_html:')
    s = s[:i] + block + s[i:]
    open(p, 'w', encoding='utf-8').write(s)
    print(lang, 'ok')
