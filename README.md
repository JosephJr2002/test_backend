# test_backend
Ce dépôt est initié dans le but de passer les tests dans le compte de la candidature au poste de développeur fullstack au sein de la société Aïdal Factory

Exercice 1:
Objectif
Afficher dynamiquement une image portrait ou paysage dans une div.A, en fonction du ratio de la div, avec 15px de marge intérieure tout autour.

***Etapes du raisonnement
- Utiliser ResizeObserver (API native moderne) pour observer les changements de dimensions de .A
- Appeler la fonction resized() à chaque changement
- Dans resized(), récupérer offsetWidth et offsetHeight de la div
- Calculer le ratio : width / height
- Choisir l’image à afficher selon le ratio :
- Si ratio > 1 → paysage
- Sinon → portrait
- Utiliser padding: 15px sur .A
- Utiliser width: 100% et height: 100% sur l’image avec object-fit: contain

***Exécution
- Se positionner dans le dossier resized
- Ouvrir le fichier resized.html
- Faire un clic droit dans le fichier et choisir ouvrir avec le navigateur
- Cliquer sur Simuler Portrait pour voir le rendu
- Cliquer sur Simuler Paysage pour voir le rendu 
 

Exercice 2:
Objectif
Créer une fonction analyzeCommands() qui :
- récupère toutes les commandes via getCommands()
- agrège les quantités de chaque produit (ref) dans toutes les commandes
- retourne un objet { [ref]: totalQuantity }

***Étapes de raisonnement
- Appeler getCommands() pour récupérer les commandes.
- Parcourir chaque commande et chaque produit dans products.
- Accumuler les quantités dans un objet result.

*** Exécution
- Se positionner dans le répertoire Commande_Product en exécutant la commande cd Commande_Product
- Exécuter la commande "node dist/fonction.js" pour afficher le résultat en console

Exercice 3
Objectif
Créer une fonction securityUncheckedSince(data, nbMonth) qui retourne la liste des services et sous-services dont la dernière vérification de sécurité date de plus de N mois.

***Etapes du raisonnement
- Comprendre la structure des données
- Calculer l’ancienneté de la vérification
- Parcourir récursivement tous les services
- Stocker les noms des services non vérifiés
- Retourner le résultat

***Etapes d'exécution
- Se positionner dans le répertoire Commande_Product en exécutant la commande cd Commande_Product
- Exécuter la commande "node dist/securityUncheckedSince.js" pour afficher le résultat en console

NB : Les résultats sont visibles sur les photos dans le dossier racine


