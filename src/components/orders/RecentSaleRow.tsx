import { AppIcon } from "@/components/AppIcon";
import { icons } from "@/constants/icons";
import { ThemeColors, type } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Order } from "@/types/order";
import { formatMoney } from "@/utils/format";
import { Pressable, StyleSheet, Text, View } from "react-native";

// One compact line in the Today tab's Recent sales list. Tapping it opens the receipt.
type Props = { order: Order; onPress: (order: Order) => void };

export function RecentSaleRow({ order, onPress }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  const time = new Date(order.createdAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const itemCount = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <Pressable
      accessibilityHint="Opens the receipt"
      accessibilityLabel={`Order ${order.number}, ${formatMoney(order.total)}`}
      accessibilityRole="button"
      onPress={() => onPress(order)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.flex}>
        <Text style={styles.number}>Order #{order.number}</Text>
        <Text style={styles.meta}>
          {time} · {itemCount} {itemCount === 1 ? "item" : "items"} · {order.customerName ?? "Walk-in"}
        </Text>
      </View>
      <Text style={styles.total}>{formatMoney(order.total)}</Text>
      <AppIcon name={icons.forward} color={colors.onSurfaceVariant} size={18} />
    </Pressable>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 },
    pressed: { opacity: 0.6 },
    flex: { flex: 1 },
    number: { ...type.titleSmall, color: colors.onSurface },
    meta: { ...type.bodySmall, color: colors.onSurfaceVariant },
    total: { ...type.titleSmall, color: colors.onSurface },
  });
}
