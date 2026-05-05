# Générateur de CV Professionnel

Un générateur de CV moderne et professionnel créé avec HTML, CSS et JavaScript. Permet de créer des CV personnalisés avec différents templates et de les exporter en PDF.

## 🚨 IMPORTANT - Comment utiliser correctement

### ⚠️ Problème de sécurité des navigateurs
Les navigateurs modernes bloquent certaines fonctionnalités lorsque vous ouvrez directement un fichier HTML (`file://`). Pour une expérience complète, utilisez un **serveur web local**.

### 🛠️ Solution recommandée

#### Option 1 : Extension VS Code Live Server (Recommandé)
1. Installez l'extension **Live Server** dans VS Code
2. Faites un clic droit sur `index.html` → "Open with Live Server"
3. Le générateur s'ouvrira avec toutes les fonctionnalités actives

#### Option 2 : Python Simple Server
```bash
# Dans le dossier du projet
python -m http.server 8000
# Puis ouvrez http://localhost:8000 dans votre navigateur
```

#### Option 3 : Node.js
```bash
npm install -g http-server
http-server
```

## ✅ Fonctionnalités

- **📋 Interface intuitive** : Formulaire simple et organisé par onglets
- **🎨 Templates multiples** : 10 designs différents (Moderne, Classique, Créatif, Minimaliste, Exécutif, Développeur, Designer, Académique, Startup, Sombre)
- **👁️ Aperçu en temps réel** : Le CV se met à jour automatiquement lors de la saisie
- **📄 Export PDF** : Téléchargez votre CV au format PDF (nécessite un serveur web)
- **💾 Sauvegarde/Chargement** : Sauvegardez vos données et rechargez-les plus tard
- **📱 Responsive Design** : Fonctionne sur tous les appareils
- **➕ Sections dynamiques** : Ajoutez/supprimez des expériences, formations, compétences et projets

## 📁 Structure du projet

```
CV-generator/
├── index.html          # Page principale
├── styles.css          # Styles CSS avec 10 templates
├── script.js           # Logique JavaScript
└── README.md           # Documentation
```

## 🚀 Comment utiliser

### 1. **Lancer le générateur**
- Utilisez Live Server dans VS Code ou un autre serveur web local
- N'ouvrez PAS directement le fichier HTML dans le navigateur

### 2. **Remplir vos informations**
- **👤 Informations personnelles** : Nom, titre, contact, résumé
- **💼 Expérience** : Ajoutez vos expériences professionnelles
- **🎓 Formation** : Ajoutez votre parcours académique
- **⚙️ Compétences** : Listez vos compétences techniques et langues
- **🔧 Projets** : Mettez en valeur vos projets personnels ou professionnels

### 3. **Choisir un template**
- **🎨 Moderne** : Design épuré avec des couleurs modernes
- **📜 Classique** : Format traditionnel et professionnel
- **🌈 Créatif** : Design original avec un fond dégradé
- **⚡ Minimaliste** : Design épuré et minimal
- **🏢 Exécutif** : Style formel pour cadres supérieurs
- **💻 Développeur** : Thème VS Code avec couleurs syntaxiques
- **🎨 Designer** : Header dégradé vibrant
- **📚 Académique** : Style formel pour chercheurs
- **🚀 Startup** : Design moderne avec cartes vertes
- **🌙 Sombre** : Theme dark avec couleurs vibrantes

### 4. **Générer et exporter**
- Le CV se génère automatiquement en temps réel
- **📄 Télécharger PDF** (nécessite un serveur web)
- **💾 Sauvegarder** vos données
- **📂 Charger** des données précédemment sauvegardées

## 📋 Sections du CV

### 👤 Informations personnelles
- Nom complet
- Titre professionnel
- Email et téléphone
- Adresse
- LinkedIn et GitHub
- Résumé professionnel

### 💼 Expérience professionnelle
Pour chaque expérience :
- Poste
- Entreprise
- Période
- Description des responsabilités et réalisations

### 🎓 Formation
Pour chaque formation :
- Diplôme
- Établissement
- Période
- Description (mentions, spécialisations)

### ⚙️ Compétences
- **Compétences techniques** : Technologies, langages de programmation, outils
- **Langues** : Langues parlées avec niveau

### 🔧 Projets
Pour chaque projet :
- Nom du projet
- Description
- Technologies utilisées
- Lien vers le projet (GitHub, site web, etc.)

## 🎨 Templates disponibles

### 🎨 Template Moderne
- Design épuré avec des couleurs modernes
- Mise en page claire et aérée
- Idéal pour les professions créatives et tech

### 📜 Template Classique
- Format traditionnel et professionnel
- Structure standard facile à lire
- Parfait pour les secteurs conservateurs

### 🌈 Template Créatif
- Design original avec fond dégradé
- Mise en page audacieuse
- Excellent pour les professions artistiques et créatives

### ⚡ Template Minimaliste
- Design ultra-épuré
- Typographie fine et espacement généreux
- Parfait pour un style épuré

### 🏢 Template Exécutif
- Style formel avec police Georgia
- Bordures et mise en page structurée
- Idéal pour les postes de direction

### 💻 Template Développeur
- Thème inspiré de VS Code
- Couleurs syntaxiques et police monospace
- Parfait pour les développeurs

### 🎨 Template Designer
- Header dégradé orange/jaune
- Design créatif avec éléments graphiques
- Idéal pour les designers créatifs

### 📚 Template Académique
- Style Times New Roman formel
- Structure optimisée pour la recherche
- Parfait pour chercheurs et universitaires

### 🚀 Template Startup
- Design moderne avec cartes et ombres
- Couleur verte dynamique
- Parfait pour l'écosystème startup

### 🌙 Template Sombre
- Theme dark avec fond #121212
- Couleurs vibrantes (purple, cyan)
- Design moderne et élégant

## 🛠️ Personnalisation

Le générateur est facilement personnalisable :

- **Styles** : Modifiez `styles.css` pour changer les couleurs, polices et mise en page
- **Templates** : Ajoutez de nouveaux templates dans `script.js`
- **Sections** : Étendez le formulaire pour ajouter de nouvelles sections

## 🔧 Compatibilité

- ✅ Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- ✅ Responsive design pour mobile et tablette
- ✅ Export PDF compatible avec tous les lecteurs PDF
- ⚠️ Export PDF nécessite un serveur web local

## 💻 Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec Flexbox et Grid
- **JavaScript (ES6+)** : Logique interactive
- **html2pdf.js** : Génération de PDF
- **Google Fonts** : Typographie moderne (Inter)
- **Bootstrap Icons** : Icônes professionnelles

## 📝 Conseils d'utilisation

1. **Soyez concis** : Un CV ne doit pas dépasser 1-2 pages
2. **Utilisez des mots-clés** : Adaptez votre CV aux offres d'emploi
3. **Vérifiez l'orthographe** : Relisez attentivement avant d'exporter
4. **Sauvegardez souvent** : Conservez vos données pour les réutiliser
5. **Testez différents templates** : Choisissez celui qui met le mieux en valeur votre profil

## 🐛 Dépannage

### Problèmes courants

**❌ Le PDF ne se génère pas** :
- ✅ Utilisez un serveur web local (Live Server)
- ✅ Vérifiez votre connexion internet
- ✅ Assurez-vous que votre navigateur est à jour

**❌ Le formulaire ne se met pas à jour** :
- ✅ Rafraîchissez la page
- ✅ Vérifiez la console du navigateur pour d'éventuelles erreurs

**❌ Les données ne se chargent pas** :
- ✅ Vérifiez que le fichier JSON est bien formaté
- ✅ Assurez-vous que le fichier n'est pas corrompu

**❌ Erreur "Unsafe attempt to load URL"** :
- ✅ Utilisez un serveur web local au lieu d'ouvrir directement le fichier

## 📄 Licence

Ce projet est libre d'utilisation et de modification.

---

**🚀 Créé avec ❤️ pour vous aider à créer le CV parfait**
