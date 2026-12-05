import { StatCard } from "@/components/orders/StatCard";
import { formatMoney } from "@/utils/format";
import { StyleSheet, View } from "react-native";

// The three headline numbers at the top of the Today tab
type Props = { totalSales: number; orderCount: number; averageOrder: number };

export function TodaySummary({ totalSales, orderCount, averageOrder }: Props) {
  return (
    <View style={styles.row}>
      <StatCard label="Total sales" value={formatMoney(totalSales)} />
      <StatCard label="Completed orders" value={String(orderCount)} />
      <StatCard label="Average order" value={formatMoney(averageOrder)} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
});
