import { SectionCard } from "@/components/customer/SectionCard";
import { ProductRankList } from "@/components/orders/ProductRankList";
import { RecentSaleRow } from "@/components/orders/RecentSaleRow";
import { TodaySummary } from "@/components/orders/TodaySummary";
import { icons } from "@/constants/icons";
import { ThemeColors, type } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Order } from "@/types/order";
import { getDailySummary } from "@/utils/orders";
import { StyleSheet, Text, View } from "react-native";

// "How did we do this shift?": today's totals, best sellers and latest orders
type Props = { orders: Order[]; onSelectOrder: (order: Order) => void };

export function TodayTab({ orders, onSelectOrder }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const summary = getDailySummary(orders);

  return (
    <View style={styles.container}>
      <TodaySummary averageOrder={summary.averageOrder} orderCount={summary.orderCount} totalSales={summary.totalSales} />

      <View style={styles.sections}>
        <SectionCard icon={icons.loyalty} style={styles.section} title="Top sellers">
          <ProductRankList emptyMessage="Best sellers show up after the first sale today." products={summary.topSellers} />
        </SectionCard>

        <SectionCard icon={icons.history} style={styles.section} title="Recent sales">
          {summary.recentOrders.length === 0 ? (
            <Text style={styles.empty}>No sales yet today.</Text>
          ) : (
            <View>
              {summary.recentOrders.map((order, index) => (
                <View key={order.id} style={index > 0 && styles.divider}>
                  <RecentSaleRow onPress={onSelectOrder} order={order} />
                </View>
              ))}
            </View>
          )}
        </SectionCard>
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { gap: 12 },
    // Side by side on tablets, stacked on phones
    sections: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
    section: { flexGrow: 1, flexBasis: 300 },
    empty: { ...type.bodyMedium, color: colors.onSurfaceVariant },
    divider: { borderTopWidth: 1, borderTopColor: colors.outlineVariant },
  });
}
