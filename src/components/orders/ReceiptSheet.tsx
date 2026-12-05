import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { icons } from "@/constants/icons";
import { ThemeColors, type } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { Order } from "@/types/order";
import { formatDateTime, formatMoney } from "@/utils/format";
import { ScrollView, StyleSheet, Text, View } from "react-native";

// On-screen copy of an order's receipt, with a button to print it again
type Props = {
  order: Order | null;
  onClose: () => void;
  onReprint: (order: Order) => void;
};

export function ReceiptSheet({ order, onClose, onReprint }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <BottomSheet onClose={onClose} visible={order !== null}>
      {order && (
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Order #{order.number}</Text>
            <Text style={styles.meta}>
              {formatDateTime(order.createdAt)} · {order.customerName ?? "Walk-in"} · Served by {order.staffName}
            </Text>
          </View>

          <ScrollView contentContainerStyle={styles.lines} style={styles.flex}>
            {order.lines.map((line) => (
              <View key={line.id} style={styles.row}>
                <Text style={styles.lineName}>
                  {line.quantity} × {line.name}
                </Text>
                <Text style={styles.lineAmount}>{formatMoney(line.price * line.quantity)}</Text>
              </View>
            ))}
          </ScrollView>

          <View style={styles.totals}>
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>{formatMoney(order.subtotal)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Tax</Text>
              <Text style={styles.value}>{formatMoney(order.tax)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.total}>{formatMoney(order.total)}</Text>
            </View>
            <Button icon={icons.print} label="Reprint receipt" large onPress={() => onReprint(order)} style={styles.button} />
          </View>
        </View>
      )}
    </BottomSheet>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.surfaceContainerLow },
    flex: { flex: 1 },
    header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant },
    title: { ...type.headlineSmall, color: colors.onSurface },
    meta: { ...type.bodyMedium, color: colors.onSurfaceVariant, marginTop: 4 },
    lines: { padding: 20, gap: 10 },
    row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
    lineName: { ...type.bodyLarge, flex: 1, color: colors.onSurface },
    lineAmount: { ...type.bodyLarge, color: colors.onSurface },
    totals: { padding: 20, gap: 6, borderTopWidth: 1, borderTopColor: colors.outlineVariant },
    label: { ...type.bodyMedium, color: colors.onSurfaceVariant },
    value: { ...type.bodyMedium, color: colors.onSurface },
    totalLabel: { ...type.titleMedium, color: colors.onSurface },
    total: { ...type.headlineSmall, color: colors.onSurface },
    button: { marginTop: 10 },
  });
}
