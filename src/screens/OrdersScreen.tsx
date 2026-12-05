import { SafeAreaView } from "@/components/SafeArea";
import { AppHeader } from "@/components/AppHeader";
import { HistoryTab } from "@/components/orders/HistoryTab";
import { ReceiptSheet } from "@/components/orders/ReceiptSheet";
import { TodayTab } from "@/components/orders/TodayTab";
import { SegmentedButtons } from "@/components/ui/SegmentedButtons";
import { Snackbar } from "@/components/ui/Snackbar";
import { icons } from "@/constants/icons";
import { ThemeColors, type } from "@/constants/theme";
import { useAuth } from "@/context/AuthContext";
import { useOrder } from "@/context/OrderContext";
import { useTheme } from "@/context/ThemeContext";
import { Order } from "@/types/order";
import { createReceiptHtml } from "@/utils/receipt";
import * as Print from "expo-print";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type Tab = "today" | "history";

// "Checks" page: today's shift summary and the full order history
export function OrdersScreen() {
  const { colors } = useTheme();
  const { staff } = useAuth();
  const { orders } = useOrder();
  const styles = createStyles(colors);
  const [tab, setTab] = useState<Tab>("today");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [message, setMessage] = useState("");

  async function handleReprint(order: Order) {
    // Close the receipt sheet first so the print dialog isn't hidden behind it
    setSelectedOrder(null);
    try {
      await Print.printAsync({ html: createReceiptHtml(order) });
    } catch (error) {
      console.warn("Reprint failed", error);
      setMessage(`Receipt for order #${order.number} not printed.`);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader current="orders" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Checks</Text>
        <View style={styles.tabs}>
          <SegmentedButtons
            onChange={setTab}
            options={[
              { value: "today", label: "Today", icon: icons.store },
              { value: "history", label: "History", icon: icons.history },
            ]}
            selected={tab}
          />
        </View>

        {tab === "today" ? (
          <TodayTab onSelectOrder={setSelectedOrder} orders={orders} />
        ) : (
          <HistoryTab onReprint={handleReprint} onSelectOrder={setSelectedOrder} orders={orders} staffName={staff?.name} />
        )}
      </ScrollView>
      <Snackbar message={message} onDismiss={() => setMessage("")} />
      <ReceiptSheet onClose={() => setSelectedOrder(null)} onReprint={handleReprint} order={selectedOrder} />
    </SafeAreaView>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.surface },
    content: { width: "100%", maxWidth: 900, alignSelf: "center", padding: 16, paddingBottom: 32, gap: 12 },
    heading: { ...type.headlineMedium, color: colors.onSurface },
    tabs: { maxWidth: 360, marginBottom: 4 },
  });
}
