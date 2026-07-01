# 🏦 Banka — Application Bancaire Mobile

Application mobile de gestion bancaire développée avec **React Native** et **Expo**.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)

## ✨ Fonctionnalités

- **📊 Tableau de bord** — Vue d'ensemble des comptes avec solde total
- **💳 Détail des comptes** — Consultation des transactions et opérations (débit/crédit)
- **🔄 Virements** — Transfert d'argent entre comptes
- **📜 Historique** — Liste chronologique de toutes les opérations
- **🔒 Sécurité** — Confirmation avant chaque opération sensible
- **🎨 UX soignée** — Indicateurs de solde faible, boutons désactivés si nécessaire

## 🚀 Démarrage rapide

### Prérequis

- Node.js (v14+)
- npm ou yarn
- Expo CLI

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/votre-utilisateur/banka-app.git
cd banka-app

# Installer les dépendances
npm install

# Lancer l'application
npm start
```

### Exécution sur mobile

- **Android** : Scanner le QR code avec l'app Expo Go
- **iOS** : Scanner le QR code avec l'app Expo Go (nécessite un compte Apple)
- **Émulateur** : Appuyer sur `a` (Android) ou `i` (iOS) dans le terminal

## 📁 Structure du projet

```
banka-app/
├── App.js                    # Composant principal
├── index.js                  # Point d'entrée
├── app.json                  # Configuration Expo
├── src/
│   ├── screens/              # Écrans de l'application
│   │   ├── DashboardScreen.js
│   │   ├── AccountDetailScreen.js
│   │   ├── TransferScreen.js
│   │   └── HistoryScreen.js
│   ├── components/           # Composants réutilisables
│   │   ├── AccountCard.js
│   │   └── TransactionItem.js
│   ├── data/                 # Données statiques
│   │   └── accounts.js
│   └── theme/                # Thème et couleurs
│       └── colors.js
└── README.md
```

## 🛠️ Technologies utilisées

- **React Native** — Framework mobile cross-platform
- **Expo** — Outils de développement et déploiement
- **React Navigation** — Navigation entre écrans (Stack + Bottom Tabs)

## 📸 Captures d'écran

| Tableau de bord | Détail compte | Virement |
|----------------|---------------|----------|
| ![Dashboard](assets/screenshot1.png) | ![Detail](assets/screenshot2.png) | ![Transfer](assets/screenshot3.png) |

## 🔧 Scripts disponibles

```bash
npm start      # Lancer le serveur de développement Expo
npm run android # Lancer sur Android
npm run ios     # Lancer sur iOS
npm run web     # Lancer dans le navigateur
```

## 📄 Licence

MIT — Voir [LICENSE](LICENSE) pour plus de détails.

---

**Développé avec ❤️ par [Votre Nom]**