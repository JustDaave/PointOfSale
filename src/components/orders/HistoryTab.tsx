import { AppIcon } from "@/components/AppIcon";
import { OrderCard } from "@/components/orders/OrderCard";
import { Chip } from "@/components/ui/Chip";
import { icons } from "@/constants/icons";
import { ThemeColors, type } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Order } from "@/types/order";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

// Every order saved on this device, newest first
type Props = {
  orders: Order[];
  staffName: string | undefined;
  onSelectOrder: (order: Order) => void;
  onReprint: (order: Order) => void;
};

export function HistoryTab({ orders, staffName, onSelectOrder, onReprint }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const [onlyMine, setOnlyMine] = useState(false);
  const visibleOrders = onlyMine ? orders.filter((order) => order.staffName === staffName) : orders;

  return (
    <View style={styles.container}>
      <View style={styles.filters}>
        <Chip label={`All orders (${orders.length})`} onPress={() => setOnlyMine(false)} selected={!onlyMine} />
        <Chip label={`Served by ${staffName}`} onPress={() => setOnlyMine(true)} selected={onlyMine} />
      </View>

      {visibleOrders.length === 0 ? (
        <View style={styles.empty}>
          <AppIcon name={icons.orders} color={colors.primary} size={48} />
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptyText}>Completed orders are saved here, even after the app is closed.</Text>
        </View>
      ) : (
        visibleOrders.map((order) => <OrderCard key={order.id} onPress={onSelectOrder} onReprint={onReprint} order={order} />)
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { gap: 12 },
    filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
    empty: { alignItems: "center", paddingVertical: 64, gap: 8 },
    emptyTitle: { ...type.titleLarge, color: colors.onSurface },
    emptyText: { ...type.bodyMedium, color: colors.onSurfaceVariant, textAlign: "center" },
  });
}
