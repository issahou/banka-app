import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import TransactionItem from '../components/TransactionItem';

// Fonction pour parser une date au format DD/MM/YYYY et retourner un objet Date
const parseDate = (dateStr) => {
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Les mois commencent à 0 en JS
    const year = parseInt(parts[2], 10);
    return new Date(year, month, day);
  }
  return new Date(0); // Retourne une date invalide si le format est incorrect
};

export default function HistoryScreen({ accounts }) {
  // Agréger toutes les transactions de tous les comptes
  const allTransactions = accounts
    .flatMap(acc =>
      acc.transactions.map(tx => ({
        ...tx,
        accountLabel: acc.label,
        uniqueKey: acc.id + '-' + tx.id,
      }))
    )
    // Tri chronologique décroissant (dates les plus récentes en premier)
    .sort((a, b) => parseDate(b.date) - parseDate(a.date));

  return (
    <View style={styles.container}>
      <FlatList
        data={allTransactions}
        keyExtractor={(item) => item.uniqueKey}
        renderItem={({ item }) => (
          <View>
            <Text style={styles.accountTag}>{item.accountLabel}</Text>
            <TransactionItem transaction={item} />
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Aucune opération dans l'historique.</Text>
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: colors.background },
  accountTag: {
    fontSize:         11,
    color:            colors.textLight,
    paddingHorizontal:16,
    paddingTop:       10,
    paddingBottom:    2,
    textTransform:    'uppercase',
    letterSpacing:    0.6,
  },
  empty: { padding: 30, textAlign: 'center', color: colors.textLight },
});