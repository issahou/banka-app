import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView
} from 'react-native';
import { colors } from '../theme/colors';

export default function TransferScreen({ route, navigation, accounts, onTransfer }) {
  const { fromAccountId } = route.params;

  // Récupérer le compte source
  const sourceAccount = accounts.find(a => a.id === fromAccountId);

  // État pour le compte destinataire sélectionné
  const [toAccountId, setToAccountId] = useState('');
  const [amount, setAmount] = useState('');
  const [label, setLabel] = useState('');

  // Filtrer les comptes disponibles (exclure le compte source)
  const availableAccounts = accounts.filter(a => a.id !== fromAccountId);

  if (!sourceAccount) {
    return <Text style={{ padding: 20 }}>Compte source introuvable.</Text>;
  }

  const handleTransfer = () => {
    const numAmount = parseFloat(amount);

    // Validations
    if (!toAccountId) {
      Alert.alert('Compte manquant', 'Veuillez sélectionner un compte destinataire.');
      return;
    }
    if (!label.trim()) {
      Alert.alert('Champ manquant', 'Veuillez saisir un libellé.');
      return;
    }
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Montant invalide', 'Veuillez saisir un montant positif.');
      return;
    }
    if (numAmount > sourceAccount.balance) {
      Alert.alert(
        'Solde insuffisant',
        `Votre solde est de ${sourceAccount.balance.toLocaleString('fr-FR')} MAD. Opération rejetée.`
      );
      return;
    }

    // Confirmation avant exécution
    const destAccount = accounts.find(a => a.id === toAccountId);
    Alert.alert(
      'Confirmer le virement',
      `${numAmount.toLocaleString('fr-FR')} MAD\nDe : ${sourceAccount.label}\nVers : ${destAccount?.label}\nLibellé : "${label}"`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => {
            const success = onTransfer(fromAccountId, toAccountId, numAmount, label);
            if (success) {
              Alert.alert('Succès', 'Virement effectué avec succès.');
              setToAccountId('');
              setAmount('');
              setLabel('');
              navigation.goBack();
            } else {
              Alert.alert('Échec', 'Le virement a échoué. Vérifiez votre solde.');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Compte source */}
      <View style={styles.sourceCard}>
        <Text style={styles.cardLabel}>Compte source</Text>
        <Text style={styles.accountName}>{sourceAccount.label}</Text>
        <Text style={styles.balance}>
          {sourceAccount.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} MAD
        </Text>
      </View>

      {/* Sélection du compte destinataire */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte destinataire</Text>
        <View style={styles.accountList}>
          {availableAccounts.map(account => (
            <TouchableOpacity
              key={account.id}
              style={[
                styles.accountOption,
                toAccountId === account.id && styles.accountOptionSelected
              ]}
              onPress={() => setToAccountId(account.id)}
            >
              <View style={styles.accountInfo}>
                <Text style={[
                  styles.accountOptionLabel,
                  toAccountId === account.id && styles.accountOptionLabelSelected
                ]}>
                  {account.label}
                </Text>
                <Text style={styles.accountOptionBalance}>
                  {account.balance.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} MAD
                </Text>
              </View>
              <View style={[
                styles.radio,
                toAccountId === account.id && styles.radioSelected
              ]} />
            </TouchableOpacity>
          ))}
        </View>
        {availableAccounts.length === 0 && (
          <Text style={styles.emptyText}>Aucun autre compte disponible.</Text>
        )}
      </View>

      {/* Formulaire de virement */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Détails du virement</Text>
        <TextInput
          style={styles.input}
          placeholder="Libellé du virement"
          value={label}
          onChangeText={setLabel}
          placeholderTextColor={colors.textLight}
        />
        <TextInput
          style={styles.input}
          placeholder="Montant en MAD"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          placeholderTextColor={colors.textLight}
        />
      </View>

      {/* Bouton de validation */}
      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleTransfer}
      >
        <Text style={styles.submitBtnText}>Effectuer le virement</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  sourceCard: {
    backgroundColor: colors.primary,
    padding: 24,
    alignItems: 'center',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
  },
  accountName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  balance: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },
  section: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  accountList: {
    gap: 8,
  },
  accountOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  accountOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.background,
  },
  accountInfo: {
    flex: 1,
  },
  accountOptionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  accountOptionLabelSelected: {
    color: colors.primary,
  },
  accountOptionBalance: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    marginLeft: 12,
  },
  radioSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  emptyText: {
    color: colors.textLight,
    fontStyle: 'italic',
    padding: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
    backgroundColor: colors.card,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    margin: 16,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});