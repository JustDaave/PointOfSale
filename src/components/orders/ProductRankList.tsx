import { shape, ThemeColors, type } from "@/constants/theme";
import { useTheme } from "@/context/ThemeContext";
import { StyleSheet, Text, View } from "react-native";

// Numbered list of products and how many sold, used for a customer's
// favorite products and for today's top sellers.
type RankedProduct = { id: string; name: string; quantity: number };

type Props = { products: RankedProduct[]; emptyMessage: string };

export function ProductRankList({ products, emptyMessage }: Props) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  if (products.length === 0) return <Text style={styles.empty}>{emptyMessage}</Text>;

  return (
    <View style={styles.list}>
      {products.map((product, index) => (
        <View key={product.id} style={styles.row}>
          <View style={styles.rank}>
            <Text style={styles.rankText}>{index + 1}</Text>
          </View>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.quantity}>× {product.quantity}</Text>
        </View>
      ))}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    empty: { ...type.bodyMedium, color: colors.onSurfaceVariant },
    list: { gap: 12 },
    row: { flexDirection: "row", alignItems: "center", gap: 12 },
    rank: {
      width: 28,
      height: 28,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: shape.full,
      backgroundColor: colors.secondaryContainer,
    },
    rankText: { ...type.labelLarge, color: colors.onSecondaryContainer },
    name: { ...type.bodyLarge, flex: 1, color: colors.onSurface },
    quantity: { ...type.labelLarge, color: colors.onSurfaceVariant },
  });
}
